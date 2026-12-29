/**
 * Lectures et écritures sur tables live.
 * Table absente → ABSENTE. Aucune liste inventée. Refus RLS affiché tel quel.
 */

import { describeError } from './errors.js';

export function isMissingTableError(error) {
  if (!error) return false;
  const text = `${error.code || ''} ${error.message || ''} ${error.details || ''} ${error.hint || ''}`;
  return /42P01|PGRST205|PGRST202|does not exist|Could not find the table|Could not find the function|schema cache/i.test(text);
}

export function isMissingRpcError(error) {
  if (!error) return false;
  const text = `${error.code || ''} ${error.message || ''} ${error.details || ''} ${error.hint || ''}`;
  return /PGRST202|PGRST203|42883|Could not find the function|does not exist/i.test(text);
}

export function missingRpcLabel(rpc) {
  return `${rpc} : ABSENTE`;
}

export function missingTableLabel(table) {
  return `${table} : ABSENTE`;
}

export async function probeTable(client, table, schoolId) {
  // head:true masque PGRST205 (HTTP 204, error null). La sonde lit une ligne réelle.
  let query = client.from(table).select('id').limit(1);
  if (schoolId) query = query.eq('school_id', schoolId);
  const result = await query;
  if (result.error && isMissingTableError(result.error)) {
    return { present: false, error: result.error };
  }
  return { present: true, error: result.error || null };
}

export async function loadSchoolRows(client, table, columns, schoolId, orderColumn = 'id') {
  const probe = await probeTable(client, table, schoolId);
  if (!probe.present) {
    return { missing: true, error: probe.error, data: null };
  }
  let query = client.from(table).select(columns).eq('school_id', schoolId);
  if (orderColumn) query = query.order(orderColumn, { ascending: false });
  const listed = await query;
  if (listed.error && isMissingTableError(listed.error)) {
    return { missing: true, error: listed.error, data: null };
  }
  return { missing: false, error: listed.error || null, data: listed.data ?? [] };
}

export async function insertSchoolRow(client, table, payload, columns) {
  const inserted = await client.from(table).insert(payload).select(columns).maybeSingle();
  if (inserted.error && isMissingTableError(inserted.error)) {
    return { missing: true, error: inserted.error, data: null };
  }
  return { missing: false, error: inserted.error || null, data: inserted.data ?? null };
}

export async function probeRpc(client, rpc, args = {}) {
  const result = await client.rpc(rpc, args);
  if (result.error && isMissingRpcError(result.error)) {
    return { present: false, error: result.error, data: null };
  }
  return { present: true, error: result.error || null, data: result.data ?? null };
}

export async function rereadSchoolRow(client, table, columns, id) {
  const reread = await client.from(table).select(columns).eq('id', id).maybeSingle();
  if (reread.error && isMissingTableError(reread.error)) {
    return { missing: true, error: reread.error, data: null };
  }
  return { missing: false, error: reread.error || null, data: reread.data ?? null };
}

export async function updateSchoolRow(client, table, id, patch, columns) {
  const updated = await client.from(table).update(patch).eq('id', id).select(columns).maybeSingle();
  if (updated.error && isMissingTableError(updated.error)) {
    return { missing: true, error: updated.error, data: null };
  }
  if (updated.error) {
    return { missing: false, error: updated.error, data: null };
  }
  if (!updated.data) {
    return {
      missing: false,
      error: { code: '42501', message: `Mise à jour ${table} refusée ou aucune ligne visible après écriture.` },
      data: null,
    };
  }
  return { missing: false, error: null, data: updated.data };
}

export function describeLiveError(error) {
  return describeError(error);
}

const LIVE_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Refuse null, "null" et toute valeur qui n’est pas un uuid. Aucune requête uuid n’est envoyée sinon. */
export function asLiveUuid(value) {
  if (value == null) return null;
  const text = String(value).trim();
  if (!text || text.toLowerCase() === 'null' || text.toLowerCase() === 'undefined') return null;
  return LIVE_UUID.test(text) ? text : null;
}
