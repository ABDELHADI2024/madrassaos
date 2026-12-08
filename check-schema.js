import { createClient } from '@supabase/supabase-js';

const configuredUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const url = configuredUrl || 'https://jnqxiggbzpbrbuydvlwf.supabase.co';

if (url !== 'https://jnqxiggbzpbrbuydvlwf.supabase.co') {
  console.error('Refus: seul le projet Supabase DEV jnqxiggbzpbrbuydvlwf est autorisé');
  process.exit(1);
}
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!anonKey) {
  console.error('NEXT_PUBLIC_SUPABASE_ANON_KEY not set');
  process.exit(1);
}

const supabase = createClient(url, anonKey);

// Known tables from migrations
const knownTables = [
  'profiles', 'platform_admins', 'school_groups', 'schools',
  'saas_prospects', 'saas_plans', 'saas_subscriptions', 'saas_invoices', 'saas_payments', 'saas_support_tickets',
  'school_roles', 'role_permissions', 'memberships', 'delegations', 'approval_requests', 'audit_logs',
  'academic_years', 'classes', 'subjects', 'class_subject_coefficients',
  'students', 'guardians', 'student_guardians', 'enrollments', 'admissions',
  'rooms', 'timetable_slots', 'evaluations', 'grade_entries', 'report_card_snapshots',
  'attendance_records', 'attendance_justifications', 'homework_assignments', 'homework_submissions',
  'competency_assessments', 'discipline_events',
  'school_fee_schedules', 'school_scholarships', 'school_invoices', 'school_payments',
  'school_cash_registers', 'school_expenses',
  'transport_routes', 'transport_enrollments',
  'canteen_menus', 'canteen_reservations',
  'library_books', 'library_loans',
  'hr_employees', 'hr_leaves',
  'messages', 'school_tasks', 'school_documents', 'massar_import_batches'
];

async function checkSchema() {
  console.log('Checking table existence and RLS status...\n');
  
  for (const table of knownTables) {
    try {
      const { data, error, count } = await supabase
        .from(table)
        .select('*', { count: 'exact', head: true });
      
      if (error) {
        console.log(`❌ ${table}: ${error.message}`);
      } else {
        console.log(`✅ ${table}: exists (count: ${count})`);
      }
    } catch (e) {
      console.log(`❌ ${table}: ${e.message}`);
    }
  }
  
  // Check RLS policies via direct SQL
  console.log('\n\nChecking RLS policies via SQL...');
  try {
    const { data: policies, error } = await supabase.rpc('get_rls_policies');
    if (error) {
      console.log('RPC not available, trying direct query...');
    } else {
      console.log('Policies:', policies);
    }
  } catch (e) {
    console.log('RPC not available');
  }
  
  // Try to query pg_policies directly via raw SQL
  console.log('\nTrying to get RLS policies...');
  try {
    // Use a raw query via a custom RPC if available
    const { data, error } = await supabase
      .from('pg_policies')
      .select('tablename, policyname, cmd, permissive')
      .eq('schemaname', 'public')
      .order('tablename');
    
    if (error) {
      console.log('Cannot query pg_policies directly:', error.message);
    } else {
      console.log('\nRLS Policies found:');
      data?.forEach(p => {
        console.log(`  ${p.tablename}.${p.policyname}: ${p.cmd} ${p.permissive ? 'PERMISSIVE' : 'RESTRICTIVE'}`);
      });
    }
  } catch (e) {
    console.log('Error querying pg_policies:', e.message);
  }
}

checkSchema();