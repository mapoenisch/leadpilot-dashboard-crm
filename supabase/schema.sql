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
