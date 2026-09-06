-- ====================================================================
-- LeadPilot Enterprise Dashboard — Supabase / PostgreSQL Schema (Phase 2.2)
-- ====================================================================

-- 1. COMPANIES TABLE
CREATE TABLE IF NOT EXISTS companies (
  id TEXT PRIMARY KEY,
  domain TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  industry TEXT NOT NULL,
  city TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  employee_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for domain lookups
CREATE INDEX IF NOT EXISTS idx_companies_domain ON companies(domain);


-- 2. CONTACTS TABLE
CREATE TABLE IF NOT EXISTS contacts (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  job_title TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for FK queries (company_id)
CREATE INDEX IF NOT EXISTS idx_contacts_company_id ON contacts(company_id);


-- 3. IMPORTED FUNNEL DEALS TABLE
CREATE TABLE IF NOT EXISTS imported_funnel_deals (
  id TEXT PRIMARY KEY,
  deal_name TEXT NOT NULL,
  stage TEXT NOT NULL,
  amount NUMERIC(12, 2) DEFAULT 0,
  close_date DATE NOT NULL,
  pipeline TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE imported_funnel_deals ENABLE ROW LEVEL SECURITY;

-- Minimal Public Read Policies for Dashboard V1
DROP POLICY IF EXISTS "Allow public read access to companies" ON companies;
CREATE POLICY "Allow public read access to companies" ON companies FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read access to contacts" ON contacts;
CREATE POLICY "Allow public read access to contacts" ON contacts FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read access to imported_funnel_deals" ON imported_funnel_deals;
CREATE POLICY "Allow public read access to imported_funnel_deals" ON imported_funnel_deals FOR SELECT USING (true);


-- ====================================================================
-- 4. LIVE KPI PIPELINE (Gate G18 — Ebene C: Reale Integrationen)
-- ====================================================================

-- Minimal privileged role for n8n ingest (operator sets password outside repo)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'n8n_ingest') THEN
    CREATE ROLE n8n_ingest WITH LOGIN NOINHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION;
  END IF;
END
$$;

-- Live KPI Events Table
CREATE TABLE IF NOT EXISTS public.live_kpi_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idempotency_key TEXT NOT NULL UNIQUE,
  contract_version TEXT NOT NULL DEFAULT '1.0',
  event_id TEXT NOT NULL,
  kpi_id TEXT NOT NULL,
  value NUMERIC NOT NULL,
  unit TEXT NOT NULL,
  occurred_at TIMESTAMPTZ NOT NULL,
  source_system TEXT NOT NULL,
  source_reference TEXT,
  quality_status TEXT NOT NULL CHECK (quality_status IN ('valid', 'degraded')),
  correlation_id TEXT NOT NULL,
  context JSONB DEFAULT '{}'::jsonb,
  provenance TEXT NOT NULL DEFAULT 'live' CHECK (provenance = 'live'),
  ingested_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_live_kpi_events_kpi_occurred ON public.live_kpi_events(kpi_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_live_kpi_events_correlation ON public.live_kpi_events(correlation_id);
CREATE INDEX IF NOT EXISTS idx_live_kpi_events_idempotency ON public.live_kpi_events(idempotency_key);
CREATE INDEX IF NOT EXISTS idx_live_kpi_events_source ON public.live_kpi_events(source_system, event_id);

-- Live KPI Rejections Audit Table
CREATE TABLE IF NOT EXISTS public.live_kpi_rejections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rejected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  error_code TEXT NOT NULL,
  error_message TEXT NOT NULL,
  correlation_id TEXT,
  source_system TEXT,
  event_id TEXT,
  sanitized_context JSONB DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_live_kpi_rejections_rejected_at ON public.live_kpi_rejections(rejected_at DESC);
CREATE INDEX IF NOT EXISTS idx_live_kpi_rejections_correlation ON public.live_kpi_rejections(correlation_id);

-- RLS & Permissions: No write policies for anon, authenticated, PUBLIC or n8n_ingest
ALTER TABLE public.live_kpi_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_kpi_rejections ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.live_kpi_events FROM anon, authenticated, PUBLIC, n8n_ingest;
REVOKE ALL ON TABLE public.live_kpi_rejections FROM anon, authenticated, PUBLIC, n8n_ingest;
GRANT USAGE ON SCHEMA public TO n8n_ingest;

-- Secure Ingest RPC (SECURITY DEFINER, pg_catalog search_path)
CREATE OR REPLACE FUNCTION public.ingest_live_kpi_event(
  p_contract_version TEXT,
  p_event_id TEXT,
  p_kpi_id TEXT,
  p_value NUMERIC,
  p_unit TEXT,
  p_occurred_at TEXT,
  p_source_system TEXT,
  p_source_reference TEXT DEFAULT NULL,
  p_quality_status TEXT DEFAULT 'valid',
  p_correlation_id TEXT DEFAULT NULL,
  p_context JSONB DEFAULT '{}'::jsonb,
  p_provenance TEXT DEFAULT 'live'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog
AS $$
DECLARE
  v_idempotency_key TEXT;
  v_occurred_at TIMESTAMPTZ;
  v_event_record public.live_kpi_events%ROWTYPE;
  v_error_code TEXT := NULL;
  v_error_message TEXT := NULL;
  v_sanitized_ctx JSONB;
BEGIN
  v_sanitized_ctx := CASE
    WHEN p_context IS NOT NULL AND jsonb_typeof(p_context) = 'object'
    THEN p_context - ARRAY['secret', 'password', 'token', 'apiKey', 'authorization', 'credential']
    ELSE '{}'::jsonb
  END;

  IF p_contract_version IS NULL OR p_contract_version <> '1.0' THEN
    v_error_code := 'INVALID_CONTRACT_VERSION';
    v_error_message := 'contractVersion must be exactly "1.0"';
  ELSIF p_provenance IS NULL OR p_provenance <> 'live' THEN
    v_error_code := 'INVALID_PROVENANCE';
    v_error_message := 'provenance must be exactly "live"';
  ELSIF p_quality_status IS NULL OR p_quality_status NOT IN ('valid', 'degraded') THEN
    v_error_code := 'INVALID_QUALITY_STATUS';
    v_error_message := 'qualityStatus must be either "valid" or "degraded"';
  ELSIF p_source_system IS NULL OR p_source_system !~ '^[a-zA-Z0-9._-]{1,128}$' THEN
    v_error_code := 'INVALID_SOURCE_SYSTEM';
    v_error_message := 'sourceSystem must match ^[a-zA-Z0-9._-]{1,128}$';
  ELSIF p_event_id IS NULL OR p_event_id !~ '^[a-zA-Z0-9._-]{1,128}$' THEN
    v_error_code := 'INVALID_EVENT_ID';
    v_error_message := 'eventId must match ^[a-zA-Z0-9._-]{1,128}$';
  ELSIF p_kpi_id IS NULL OR p_kpi_id !~ '^[a-zA-Z0-9._-]{1,128}$' THEN
    v_error_code := 'INVALID_KPI_ID';
    v_error_message := 'kpiId must match ^[a-zA-Z0-9._-]{1,128}$';
  ELSIF p_unit IS NULL OR length(btrim(p_unit)) = 0 THEN
    v_error_code := 'INVALID_UNIT';
    v_error_message := 'unit must be a non-empty string';
  ELSIF p_correlation_id IS NULL OR length(btrim(p_correlation_id)) = 0 THEN
    v_error_code := 'INVALID_CORRELATION_ID';
    v_error_message := 'correlationId must be a non-empty string';
  ELSIF p_value IS NULL OR p_value = 'NaN'::numeric OR p_value = 'Infinity'::numeric OR p_value = '-Infinity'::numeric THEN
    v_error_code := 'INVALID_VALUE';
    v_error_message := 'value must be a finite numeric value (not null, not NaN, not Infinity)';
  ELSIF p_occurred_at IS NULL OR p_occurred_at !~ '^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(\.[0-9]+)?(Z|([+-][0-9]{2}:[0-9]{2}))?$' THEN
    v_error_code := 'INVALID_TIMESTAMP';
    v_error_message := 'occurredAt must be a valid ISO-8601 timestamp string';
  ELSIF p_context IS NOT NULL AND jsonb_typeof(p_context) <> 'object' THEN
    v_error_code := 'INVALID_CONTEXT';
    v_error_message := 'context must be a valid JSON object if provided';
  ELSE
    BEGIN
      v_occurred_at := p_occurred_at::timestamptz;
    EXCEPTION WHEN OTHERS THEN
      v_error_code := 'INVALID_TIMESTAMP';
      v_error_message := 'occurredAt must represent a valid calendar timestamp';
    END;
  END IF;

  IF v_error_code IS NOT NULL THEN
    INSERT INTO public.live_kpi_rejections (
      error_code,
      error_message,
      correlation_id,
      source_system,
      event_id,
      sanitized_context
    ) VALUES (
      v_error_code,
      v_error_message,
      p_correlation_id,
      p_source_system,
      p_event_id,
      v_sanitized_ctx
    );

    RETURN jsonb_build_object(
      'status', 'rejected',
      'error_code', v_error_code,
      'error_message', v_error_message
    );
  END IF;

  v_idempotency_key := concat(p_source_system, ':', p_event_id);

  INSERT INTO public.live_kpi_events (
    idempotency_key,
    contract_version,
    event_id,
    kpi_id,
    value,
    unit,
    occurred_at,
    source_system,
    source_reference,
    quality_status,
    correlation_id,
    context,
    provenance
  ) VALUES (
    v_idempotency_key,
    p_contract_version,
    p_event_id,
    p_kpi_id,
    p_value,
    btrim(p_unit),
    v_occurred_at,
    p_source_system,
    p_source_reference,
    p_quality_status,
    btrim(p_correlation_id),
    COALESCE(p_context, '{}'::jsonb),
    p_provenance
  )
  ON CONFLICT (idempotency_key) DO NOTHING
  RETURNING * INTO v_event_record;

  IF v_event_record.id IS NOT NULL THEN
    RETURN jsonb_build_object(
      'status', 'accepted',
      'idempotency_key', v_event_record.idempotency_key,
      'event_id', v_event_record.event_id,
      'ingested_at', to_char(v_event_record.ingested_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
    );
  END IF;

  SELECT * INTO v_event_record
  FROM public.live_kpi_events
  WHERE idempotency_key = v_idempotency_key;

  RETURN jsonb_build_object(
    'status', 'duplicate',
    'idempotency_key', v_event_record.idempotency_key,
    'event_id', v_event_record.event_id,
    'ingested_at', to_char(v_event_record.ingested_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.ingest_live_kpi_event FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.ingest_live_kpi_event TO n8n_ingest;
