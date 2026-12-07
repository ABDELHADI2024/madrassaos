import { z } from 'zod';
import type { PlatformModuleCode } from './catalog';

export type Locale = 'fr' | 'ar' | 'en';
export type AppEnv = 'dev' | 'staging' | 'prod';

export type SchoolStatus = 'draft' | 'trial' | 'active' | 'suspended' | 'archived';
export type SubscriptionStatus = 'trial' | 'active' | 'past_due' | 'suspended' | 'cancelled';

export interface SchoolBranding {
  officialName: string;
  commercialName: string;
  logoUrl: string | null;
  bannerUrl: string | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  countryCode: string;
  currencyCode: string;
  timezone: string;
}

export interface School {
  id: string;
  code: string;
  groupId: string | null;
  status: SchoolStatus;
  branding: SchoolBranding;
  enabledModules: PlatformModuleCode[];
  createdAt: string;
  updatedAt: string;
}

export interface SchoolGroup {
  id: string;
  code: string;
  name: string;
  ownerUserId: string;
  sharedPolicies: Record<string, unknown>;
  createdAt: string;
}

export type PlatformRoleCode =
  | 'super_admin'
  | 'tech_admin'
  | 'client_manager'
  | 'billing_manager'
  | 'support_agent'
  | 'sales_rep'
  | 'auditor';

export interface StableRole {
  id: string;
  schoolId: string;
  code: string;
  name: string;
  origin: string;
  route: string;
  isSystem: boolean;
  isActive: boolean;
  revision: number;
}

export interface UserMembership {
  id: string;
  userId: string;
  schoolId: string;
  roleId: string;
  roleCode: string;
  roleName: string;
  roleRoute: string;
  status: 'active' | 'suspended' | 'revoked';
  classAssignments: string[];
  subjectAssignments: string[];
}

export interface Delegation {
  id: string;
  schoolId: string;
  delegatorUserId: string;
  delegateUserId: string;
  permissions: string[];
  reason: string;
  startsAt: string;
  endsAt: string | null;
  status: 'pending' | 'active' | 'revoked' | 'expired';
}

export type ApprovalDomain = 'school' | 'saas';

export interface ApprovalRequest {
  id: string;
  domain: ApprovalDomain;
  schoolId: string | null;
  actionType: string;
  payload: Record<string, unknown>;
  requestedBy: string;
  approvedBy: string | null;
  executedBy: string | null;
  status: 'pending' | 'approved' | 'rejected' | 'executed' | 'cancelled';
  reason: string;
  revision: number;
  createdAt: string;
}

// --- Academics (C05 & C06) ---

export type AcademicYearStatus = 'preparation' | 'active' | 'closed' | 'archived';

export interface AcademicYear {
  id: string;
  schoolId: string;
  code: string; // e.g. '2026-2027'
  label: string;
  status: AcademicYearStatus;
  startsOn: string;
  endsOn: string;
  yearControlEnabled: boolean;
}

export type EnrollmentStatus = 'enrolled' | 'promoted' | 'retained' | 'transferred' | 'withdrawn';

export interface Student {
  id: string;
  schoolId: string;
  studentNumber: string;
  externalId: string | null;
  massarCode: string | null;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  gender: 'M' | 'F' | null;
  activeClassId: string | null;
  createdAt: string;
}

export interface Enrollment {
  id: string;
  schoolId: string;
  studentId: string;
  academicYearId: string;
  classId: string | null;
  status: EnrollmentStatus;
  decisionNote: string | null;
  revision: number;
}

export type GradeSpecialStatus = 'numeric' | 'absent' | 'exempt' | 'not_entered';

export interface GradeEntry {
  id: string;
  evaluationId: string;
  studentId: string;
  score: number | null; // 0..20 (or maxScore)
  specialStatus: GradeSpecialStatus;
  comment: string | null;
}

export interface Evaluation {
  id: string;
  schoolId: string;
  academicYearId: string;
  classId: string;
  subjectId: string;
  teacherUserId: string;
  term: 1 | 2 | 3;
  title: string;
  maxScore: number;
  weight: number;
  isFormative: boolean;
  status: 'draft' | 'ready' | 'locked';
}

export interface ReportCardSnapshot {
  id: string;
  schoolId: string;
  academicYearId: string;
  studentId: string;
  classId: string;
  term: 1 | 2 | 3;
  version: number;
  averageScore: number | null;
  rank: number | null;
  totalStudents: number;
  contentHash: string;
  visaByUserId: string;
  visaAt: string;
  publishedAt: string;
  isLatest: boolean;
  payload: Record<string, unknown>;
}

// --- Finance (Strict Separation: School vs SaaS) ---

export interface SchoolInvoice {
  id: string;
  schoolId: string;
  studentId: string;
  academicYearId: string;
  invoiceNumber: string;
  amountCents: number;
  paidCents: number;
  status: 'draft' | 'issued' | 'partial' | 'paid' | 'overdue' | 'cancelled';
  dueDate: string;
  label?: string | null;
  creditCents?: number;
}

export interface SchoolPayment {
  id: string;
  schoolId: string;
  invoiceId: string;
  amountCents: number;
  method: 'cash' | 'check' | 'transfer' | 'online';
  reference: string | null;
  idempotencyKey: string;
  status: 'recorded' | 'reversed';
  recordedBy: string;
  recordedAt: string;
}

export interface SaasInvoice {
  id: string;
  schoolId: string;
  subscriptionId: string;
  periodStart: string;
  periodEnd: string;
  amountCents: number;
  paidCents: number;
  status: 'issued' | 'partial' | 'paid' | 'cancelled';
}

export interface SaasPayment {
  id: string;
  saasInvoiceId: string;
  amountCents: number;
  idempotencyKey: string;
  status: 'recorded' | 'reversed';
  recordedBy: string;
  recordedAt: string;
}

// --- Documents (LOT-13 GED) ---

export interface SchoolDocument {
  id: string;
  school_id: string;
  owner_entity_type: string;
  owner_entity_id: string | null;
  storage_bucket: string;
  storage_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  uploaded_by: string | null;
  created_at: string;
}

export interface GedCategory {
  id: string;
  school_id: string;
  code: string;
  label: string;
  description: string | null;
  allowed_mime_types: string[];
  max_size_bytes: number;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface GedDocumentVersion {
  id: string;
  school_id: string;
  document_id: string;
  version: number;
  storage_bucket: string;
  storage_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  checksum: string | null;
  change_note: string | null;
  uploaded_by: string;
  created_at: string;
}

export interface GedDocumentLink {
  id: string;
  school_id: string;
  document_id: string;
  entity_type: string;
  entity_id: string;
  link_type: string;
  created_by: string | null;
  created_at: string;
}

export interface MassarImportFile {
  id: string;
  school_id: string;
  batch_id: string | null;
  storage_bucket: string;
  storage_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  row_count: number;
  valid_row_count: number;
  error_row_count: number;
  status: string;
  uploaded_by: string;
  created_at: string;
  updated_at: string;
}

export interface IntegrationWebhook {
  id: string;
  school_id: string;
  name: string;
  url: string;
  secret: string;
  events: string[];
  is_active: boolean;
  last_triggered_at: string | null;
  failure_count: number;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface IntegrationCallLog {
  id: string;
  school_id: string;
  webhook_id: string | null;
  event_type: string;
  idempotency_key: string;
  request_payload: Record<string, unknown> | null;
  response_payload: Record<string, unknown> | null;
  status_code: number | null;
  status: string;
  attempt: number;
  max_attempts: number;
  next_retry_at: string | null;
  created_at: string;
  updated_at: string;
}

// --- Zod Schemas for Input Validation ---

export const schoolBrandingSchema = z.object({
  officialName: z.string().min(2).max(160),
  commercialName: z.string().min(2).max(160),
  logoUrl: z.string().url().nullable().optional(),
  bannerUrl: z.string().url().nullable().optional(),
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  secondaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  countryCode: z.string().length(2).default('MA'),
  currencyCode: z.string().length(3).default('MAD'),
  timezone: z.string().min(3).default('Africa/Casablanca'),
});

export const positiveCentsSchema = z.number().int().positive();
export const nonNegativeCentsSchema = z.number().int().nonnegative();
