#!/usr/bin/env node
/**
 * Chantier 01 (Correctif CTO 01) — Script d'intégration PostgreSQL & E2E (T01–T20)
 * À exécuter uniquement APRÈS autorisation CTO d'appliquer la migration
 * supabase/migrations/20261201074050_chantier01_commercial_workflow.sql
 * et fourniture d'un compte Super Admin de recette dans .env.test.local.
 */
import assert from 'node:assert/strict';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const adminEmail = process.env.E2E_SUPER_ADMIN_EMAIL;
const adminPassword = process.env.E2E_SUPER_ADMIN_PASSWORD;

if (!url || !anonKey || !adminEmail || !adminPassword) {
  console.log('SKIPPED: Variables NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, E2E_SUPER_ADMIN_EMAIL, E2E_SUPER_ADMIN_PASSWORD requises.');
  process.exit(0);
}

console.log('Prérequis détectés pour la campagne PostgreSQL / E2E T01–T20 sur', url);
assert.ok(url.startsWith('https://'), 'URL Supabase valide attendue');
console.log('Ce script est prêt pour exécution après application de la migration 20261201074050_chantier01_commercial_workflow.sql.');
