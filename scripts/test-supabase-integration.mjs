import { createClient } from '@supabase/supabase-js';
import assert from 'node:assert/strict';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(url, anonKey);

async function main() {
  console.log('1. Testing public saas_plans read...');

  const { data: plans, error: plansErr } = await supabase
    .from('saas_plans')
    .select('code, name, price_cents')
    .eq('is_active', true);

  assert.equal(
    plansErr,
    null,
    `saas_plans error: ${plansErr?.message}`
  );

  assert.ok(
    plans && plans.length >= 3,
    `Expected >= 3 SaaS plans, got ${plans?.length}`
  );

  console.log(`   PASS: ${plans.length} SaaS plans returned.`);

  console.log('2. Testing anon isolation on sensitive tables...');

  for (const table of [
    'students',
    'school_invoices',
    'saas_invoices',
    'profiles',
    'grade_entries'
  ]) {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .limit(5);

    assert.ok(
      error !== null || (data && data.length === 0),
      `SECURITY BREACH: anon read ${table}`
    );
  }

  console.log(
    '   PASS: anon blocked from all sensitive student/finance/profile tables.'
  );

  console.log('3. Testing v3_branding_public RPC...');

  const { data: brand, error: brandErr } = await supabase.rpc(
    'v3_branding_public',
    {
      p_school_slug: 'groupe-scolaire-anouar-al-madina'
    }
  );

  assert.equal(
    brandErr,
    null,
    `v3_branding_public error: ${brandErr?.message}`
  );

  assert.ok(brand, 'Expected branding payload for existing school');

  console.log('   PASS: v3_branding_public returned school branding.');

  console.log('ALL SUPABASE INTEGRATION TESTS PASSED.');
}

main().catch((err) => {
  console.error('INTEGRATION TEST FAILED:', err);
  process.exit(1);
});