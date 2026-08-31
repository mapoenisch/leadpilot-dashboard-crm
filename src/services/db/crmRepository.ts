import { Company, Contact, ImportedFunnelDeal, ImportAuditSummary, Lead, Deal, Activity, LeadStatus } from '@/types/crm';
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { importCrmData } from '../import/crmImporter';
import { seedSupabaseDatabase, SeedResult } from '../import/crmSeeder';

export class CRMRepository {
  private static localData = importCrmData();

  /**
   * Fetch all 20 Companies from Supabase PostgreSQL (or fallback to local validated import)
   */
  public static async getCompanies(): Promise<Company[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('companies')
          .select('*')
          .order('name', { ascending: true });

        if (!error && data && data.length > 0) {
          return data.map((row: any) => ({
            id: row.id,
            domain: row.domain,
            name: row.name,
            industry: row.industry,
            city: row.city,
            postalCode: row.postal_code || row.postalCode,
            employeeCount: row.employee_count || row.employeeCount || 0,
          }));
        }
      } catch (e) {
        console.warn('Supabase fetch failed for companies, using fallback repository data.', e);
      }
    }
    return this.localData.companies;
  }

  /**
   * Fetch Company by ID
   */
  public static async getCompanyById(id: string): Promise<Company | null> {
    const companies = await this.getCompanies();
    return companies.find((c) => c.id === id) || null;
  }

  /**
   * Fetch all 100 Contacts from Supabase PostgreSQL (or fallback to local validated import)
   */
  public static async getContacts(): Promise<Contact[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('contacts')
          .select('*')
          .order('last_name', { ascending: true });

        if (!error && data && data.length > 0) {
          return data.map((row: any) => ({
            id: row.id,
            companyId: row.company_id || row.companyId,
            email: row.email,
            firstName: row.first_name || row.firstName,
            lastName: row.last_name || row.lastName,
            jobTitle: row.job_title || row.jobTitle,
          }));
        }
      } catch (e) {
        console.warn('Supabase fetch failed for contacts, using fallback repository data.', e);
      }
    }
    return this.localData.contacts;
  }

  /**
   * Fetch Contacts belonging to a specific Company ID
   */
  public static async getContactsByCompanyId(companyId: string): Promise<Contact[]> {
    const contacts = await this.getContacts();
    return contacts.filter((ct) => ct.companyId === companyId);
  }

  /**
   * Fetch all 40 Imported Funnel Deals from Supabase PostgreSQL (or fallback to local import)
   */
  public static async getImportedFunnelDeals(): Promise<ImportedFunnelDeal[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('imported_funnel_deals')
          .select('*')
          .order('close_date', { ascending: false });

        if (!error && data && data.length > 0) {
          return data.map((row: any) => ({
            id: row.id,
            dealName: row.deal_name || row.dealName,
            stage: row.stage,
            amount: parseFloat(row.amount) || 0,
            closeDate: row.close_date || row.closeDate,
            pipeline: row.pipeline,
          }));
        }
      } catch (e) {
        console.warn('Supabase fetch failed for imported funnel deals, using fallback repository data.', e);
      }
    }
    return this.localData.importedFunnelDeals;
  }

  /**
   * Fetch Import & Mapping Audit Summary
   */
  public static async getAuditSummary(): Promise<ImportAuditSummary> {
    return this.localData.audit;
  }

  /**
   * Trigger idempotent database seed to populate Supabase PostgreSQL tables
   */
  public static async seedDatabase(): Promise<SeedResult> {
    return seedSupabaseDatabase();
  }

  // --- Stubs for Phase 3+ compatibility ---
  public static getLeads(): Lead[] {
    return [];
  }

  public static getDeals(): Deal[] {
    return [];
  }

  public static getActivities(): Activity[] {
    return [];
  }

  // REMOVED IN AUFTRAG_016
  public static addLead(leadData: Omit<Lead, 'id' | 'createdAt'>): Lead {
    return {
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...leadData,
    };
  }

  // REMOVED IN AUFTRAG_016
  public static updateLeadStatus(leadId: string, newStatus: LeadStatus, reason?: string, triggeredBy?: string): Lead | null {
    return null;
  }
}
