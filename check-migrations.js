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

async function checkMigrations() {
  // Try to query schema_migrations
  try {
    const { data, error } = await supabase
      .from('schema_migrations')
      .select('version, name, executed_at')
      .order('version');
    
    if (error) {
      console.log('Error querying schema_migrations:', error.message);
    } else {
      console.log('Applied Migrations:');
      data?.forEach(m => {
        console.log(`  ${m.version}: ${m.name} (${m.executed_at})`);
      });
    }
  } catch (e) {
    console.log('Error:', e.message);
  }
  
  // Try supabase_migrations.schema_migrations
  try {
    const { data, error } = await supabase
      .from('supabase_migrations.schema_migrations')
      .select('version, name, executed_at')
      .order('version');
    
    if (error) {
      console.log('Error querying supabase_migrations.schema_migrations:', error.message);
    } else {
      console.log('\nApplied Migrations (supabase_migrations):');
      data?.forEach(m => {
        console.log(`  ${m.version}: ${m.name} (${m.executed_at})`);
      });
    }
  } catch (e) {
    console.log('Error:', e.message);
  }
}

checkMigrations();