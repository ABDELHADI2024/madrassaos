-- Source catalog: schools; schema only; not yet applied.
CREATE TYPE public.academic_year_status AS ENUM ('preparation', 'active', 'closed', 'archived');
CREATE TYPE public.approval_domain AS ENUM ('school', 'saas');
CREATE TYPE public.approval_status AS ENUM ('pending', 'approved', 'rejected', 'executed', 'cancelled');
CREATE TYPE public.attendance_status AS ENUM ('present', 'absent', 'late', 'excused');
CREATE TYPE public.delegation_status AS ENUM ('pending', 'active', 'revoked', 'expired');
CREATE TYPE public.enrollment_status AS ENUM ('enrolled', 'promoted', 'retained', 'transferred', 'withdrawn');
CREATE TYPE public.evaluation_status AS ENUM ('draft', 'ready', 'locked');
CREATE TYPE public.grade_special_status AS ENUM ('numeric', 'absent', 'exempt', 'not_entered');
CREATE TYPE public.invoice_status AS ENUM ('draft', 'issued', 'partial', 'paid', 'cancelled');
CREATE TYPE public.membership_status AS ENUM ('active', 'suspended', 'revoked');
CREATE TYPE public.payment_method AS ENUM ('cash', 'check', 'transfer', 'online');
CREATE TYPE public.payment_status AS ENUM ('recorded', 'reversed');
CREATE TYPE public.platform_role_code AS ENUM ('super_admin', 'tech_admin', 'client_manager', 'billing_manager', 'support_agent', 'sales_rep', 'auditor');
CREATE TYPE public.school_status AS ENUM ('draft', 'trial', 'active', 'suspended', 'archived');
CREATE TYPE public.subscription_status AS ENUM ('trial', 'active', 'past_due', 'suspended', 'cancelled');
CREATE TYPE public.user_role AS ENUM ('super_admin', 'school_admin', 'staff', 'teacher', 'student', 'parent');
