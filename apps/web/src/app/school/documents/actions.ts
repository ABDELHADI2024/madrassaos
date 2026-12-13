'use server';

import { requireSchoolPermission } from '@/lib/rbac';
import { startCircuitInstance } from '@/lib/workflows';
import { requireSchoolModule } from '@/lib/module-guard';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import {
  buildDocumentStoragePath,
  sanitizeFileName,
  validateUploadedFile,
} from '@sms-pro/domain';

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB (bucket limit)

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function redirectDocs(path: string, schoolId: string, extra: { saved?: string; error?: string }): never {
  const sp = new URLSearchParams();
  if (schoolId) sp.set('school', schoolId);
  if (extra.saved) sp.set('saved', extra.saved);
  if (extra.error) sp.set('error', extra.error);
  redirect(`${path}?${sp.toString()}`);
}

const documentSchema = z.object({
  file_name: z.string().min(1).max(200),
  owner_entity_type: z.enum(['school', 'student', 'hr', 'finance']),
  category: z.string().min(1).max(50).optional(),
  change_note: z.string().max(500).optional(),
});

export async function uploadDocument(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school, user } = await requireSchoolPermission(school_id, 'documents.manage', 'mutation');
  await requireSchoolModule('M13', school_id);

  const category = field(formData, 'category') || 'school';
  const file = formData.get('file') as File | null;

  if (!file || file.size === 0) {
    redirectDocs('/school/documents', school_id, { error: 'FICHIER_REQUIS' });
  }

  const allowedMimeTypes = [
    'application/pdf',
    'image/png',
    'image/jpeg',
    'image/webp',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ];

  const validation = validateUploadedFile(file, allowedMimeTypes, MAX_UPLOAD_BYTES);
  if (!validation.valid) {
    redirectDocs('/school/documents', school_id, { error: validation.reason ?? 'FICHIER_INVALIDE' });
  }

  const parsed = documentSchema.safeParse({
    file_name: field(formData, 'file_name') || sanitizeFileName(file.name),
    owner_entity_type: field(formData, 'owner_entity_type') || 'school',
    category: field(formData, 'category') || undefined,
    change_note: field(formData, 'change_note') || undefined,
  });

  if (!parsed.success) {
    redirectDocs('/school/documents', school_id, { error: parsed.error.errors.map((e) => e.message).join(', ') });
  }

  const storage_path = buildDocumentStoragePath(school_id, category, sanitizeFileName(file.name));

  const { error: upErr } = await db.storage.from('school-documents').upload(storage_path, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (upErr) {
    redirectDocs('/school/documents', school_id, { error: upErr.message });
  }

  const { error } = await db.from('school_documents').insert({
    school_id,
    owner_entity_type: parsed.data.owner_entity_type,
    storage_bucket: 'school-documents',
    storage_path,
    file_name: parsed.data.file_name,
    mime_type: validation.mimeType,
    size_bytes: validation.sizeBytes,
    uploaded_by: user.id,
  });

  if (!error) {
    await startCircuitInstance(db, school_id, 'documents', `Document ${parsed.data.file_name}`, user.id, { owner_entity_type: parsed.data.owner_entity_type, category });
  }

  revalidatePath('/school/documents');
  redirectDocs('/school/documents', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createDocumentVersion(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const document_id = field(formData, 'document_id');
  const { db, school, user } = await requireSchoolPermission(school_id, 'documents.manage', 'mutation');
  await requireSchoolModule('M13', school_id);

  const file = formData.get('file') as File | null;
  const change_note = field(formData, 'change_note') || null;

  if (!file || file.size === 0 || !document_id) {
    redirectDocs('/school/documents', school_id, { error: 'FICHIER_ET_DOCUMENT_REQUIS' });
  }

  const allowedMimeTypes = [
    'application/pdf',
    'image/png',
    'image/jpeg',
    'image/webp',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ];

  const validation = validateUploadedFile(file, allowedMimeTypes, MAX_UPLOAD_BYTES);
  if (!validation.valid) {
    redirectDocs('/school/documents', school_id, { error: validation.reason ?? 'FICHIER_INVALIDE' });
  }

  const { data: current } = await db
    .from('school_documents')
    .select('version, storage_path, file_name, mime_type, size_bytes')
    .eq('id', document_id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (!current) {
    redirectDocs('/school/documents', school_id, { error: 'DOCUMENT_INTROUVABLE' });
  }

  const nextVersion = (Number(current.version) ?? 0) + 1;
  const storage_path = buildDocumentStoragePath(school_id, 'versions', sanitizeFileName(file.name));

  const { error: upErr } = await db.storage.from('school-documents').upload(storage_path, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (upErr) {
    redirectDocs('/school/documents', school_id, { error: upErr.message });
  }

  const { error } = await db.from('ged_document_versions').insert({
    school_id,
    document_id,
    version: nextVersion,
    storage_bucket: 'school-documents',
    storage_path,
    file_name: parsedFileName(file.name),
    mime_type: validation.mimeType,
    size_bytes: validation.sizeBytes,
    change_note,
    uploaded_by: user.id,
  });

  if (error) {
    redirectDocs('/school/documents', school_id, { error: error.message });
  }

  await db
    .from('school_documents')
    .update({
      version: nextVersion,
      storage_path,
      file_name: parsedFileName(file.name),
      mime_type: validation.mimeType,
      size_bytes: validation.sizeBytes,
      updated_at: new Date().toISOString(),
    })
    .eq('id', document_id)
    .eq('school_id', school_id);

  revalidatePath('/school/documents');
  redirectDocs('/school/documents', school_id, { saved: '1' });
}

function parsedFileName(name: string): string {
  return sanitizeFileName(name) || 'document';
}

export async function linkDocumentToEntity(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const document_id = field(formData, 'document_id');
  const entity_type = field(formData, 'entity_type');
  const entity_id = field(formData, 'entity_id');
  const link_type = field(formData, 'link_type') || 'attachment';
  const { db, school } = await requireSchoolPermission(school_id, 'documents.manage', 'mutation');
  await requireSchoolModule('M13', school_id);

  if (!document_id || !entity_type || !entity_id) {
    redirectDocs('/school/documents', school_id, { error: 'DOCUMENT_ET_ENTITE_REQUIS' });
  }

  const { error } = await db.from('ged_document_links').insert({
    school_id,
    document_id,
    entity_type,
    entity_id,
    link_type,
  });

  revalidatePath('/school/documents');
  redirectDocs('/school/documents', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function deleteDocument(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const document_id = field(formData, 'document_id');
  const { db, school } = await requireSchoolPermission(school_id, 'documents.manage', 'mutation');
  await requireSchoolModule('M13', school_id);

  const { data: doc } = await db
    .from('school_documents')
    .select('storage_bucket, storage_path')
    .eq('id', document_id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (!doc) {
    redirectDocs('/school/documents', school_id, { error: 'DOCUMENT_INTROUVABLE' });
  }

  await db.storage.from(doc.storage_bucket).remove([doc.storage_path]);

  const { error } = await db.from('school_documents').delete().eq('id', document_id).eq('school_id', school_id);

  revalidatePath('/school/documents');
  redirectDocs('/school/documents', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createGedCategory(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school } = await requireSchoolPermission(school_id, 'documents.manage', 'mutation');
  await requireSchoolModule('M13', school_id);

  const code = field(formData, 'code');
  const label = field(formData, 'label');
  const description = field(formData, 'description') || null;
  const maxSizeRaw = field(formData, 'max_size_mb') || '10';
  const maxSizeBytes = Math.max(1, Number(maxSizeRaw)) * 1024 * 1024;

  if (!code || !label) {
    redirectDocs('/school/documents', school_id, { error: 'CODE_ET_LIBELLE_REQUIS' });
  }

  const { error } = await db.from('ged_categories').insert({
    school_id,
    code,
    label,
    description,
    allowed_mime_types: ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'],
    max_size_bytes: maxSizeBytes,
    is_active: true,
  });

  revalidatePath('/school/documents');
  redirectDocs('/school/documents', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createMassarImportFile(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school, user } = await requireSchoolPermission(school_id, 'documents.manage', 'mutation');
  await requireSchoolModule('M11', school_id);

  const file = formData.get('file') as File | null;
  const batch_id = field(formData, 'batch_id') || null;

  if (!file || file.size === 0) {
    redirectDocs('/school/massar', school_id, { error: 'FICHIER_REQUIS' });
  }

  const allowedMimeTypes = [
    'text/csv',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ];

  const validation = validateUploadedFile(file, allowedMimeTypes, 10 * 1024 * 1024);
  if (!validation.valid) {
    redirectDocs('/school/massar', school_id, { error: validation.reason ?? 'FICHIER_INVALIDE' });
  }

  const storage_path = `massar-imports/${school_id}/${crypto.randomUUID()}-${sanitizeFileName(file.name)}`;

  const { error: upErr } = await db.storage.from('massar-imports').upload(storage_path, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (upErr) {
    redirectDocs('/school/massar', school_id, { error: upErr.message });
  }

  const { error } = await db.from('massar_import_files').insert({
    school_id,
    batch_id,
    storage_bucket: 'massar-imports',
    storage_path,
    file_name: sanitizeFileName(file.name),
    mime_type: validation.mimeType,
    size_bytes: validation.sizeBytes,
    status: 'uploaded',
    uploaded_by: user.id,
  });

  revalidatePath('/school/massar');
  redirectDocs('/school/massar', school_id, error ? { error: error.message } : { saved: '1' });
}

async function requireWebhookMutation(formData: FormData) {
  const schoolId = z.string().uuid().parse(field(formData, 'school_id'));
  const { school, user } = await requireSchoolPermission(schoolId, 'documents.manage', 'mutation');
  if (school.id !== schoolId) throw new Error('SCHOOL_SCOPE_MISMATCH');
  await requireSchoolModule('M13', school.id);
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('WEBHOOK_SERVER_CONFIGURATION_REQUIRED');
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return { db, school_id: school.id, user };
}

export async function createIntegrationWebhook(formData: FormData) {
  const { db, school_id, user } = await requireWebhookMutation(formData);

  const name = field(formData, 'name');
  const url = field(formData, 'url');
  const secret = field(formData, 'secret');
  const eventsRaw = field(formData, 'events') || 'document.uploaded';

  if (!name || !url || !secret) {
    redirectDocs('/school/documents', school_id, { error: 'NOM_URL_SECRET_REQUIS' });
  }

  // Minimal secret strength: never accept trivially short or blank-padded values.
  if (secret.length < 16) {
    redirectDocs('/school/documents', school_id, { error: 'SECRET_TROP_COURT' });
  }

  try {
    const parsedUrl = new URL(url);
    if (!['https:', 'http:'].includes(parsedUrl.protocol)) {
      redirectDocs('/school/documents', school_id, { error: 'URL_INVALIDE' });
    }
  } catch {
    redirectDocs('/school/documents', school_id, { error: 'URL_INVALIDE' });
  }

  const events = eventsRaw.split(',').map((e) => e.trim()).filter(Boolean);
  if (events.length === 0) {
    redirectDocs('/school/documents', school_id, { error: 'EVENEMENTS_REQUIS' });
  }

  // Insert only — never select secret back into application memory after write.
  const { error } = await db.from('integration_webhooks').insert({
    school_id,
    name,
    url,
    secret,
    events,
    is_active: true,
    created_by: user.id,
  });

  revalidatePath('/school/documents');
  redirectDocs('/school/documents', school_id, error ? { error: 'WEBHOOK_CREATE_FAILED' } : { saved: '1' });
}

export async function deleteIntegrationWebhook(formData: FormData) {
  const { db, school_id } = await requireWebhookMutation(formData);
  const id = z.string().uuid().parse(field(formData, 'webhook_id'));
  const { data, error } = await db.from('integration_webhooks').delete()
    .eq('school_id', school_id).eq('id', id).select('id').maybeSingle();
  revalidatePath('/school/documents');
  redirectDocs('/school/documents', school_id, error || !data ? { error: 'WEBHOOK_DELETE_FAILED' } : { saved: '1' });
}

export async function rotateIntegrationWebhookSecret(formData: FormData) {
  const { db, school_id } = await requireWebhookMutation(formData);
  const id = z.string().uuid().parse(field(formData, 'webhook_id'));
  const secret = field(formData, 'secret');
  if (secret.length < 16) redirectDocs('/school/documents', school_id, { error: 'SECRET_TROP_COURT' });
  const { data, error } = await db.from('integration_webhooks').update({ secret })
    .eq('school_id', school_id).eq('id', id).select('id').maybeSingle();
  revalidatePath('/school/documents');
  redirectDocs('/school/documents', school_id, error || !data ? { error: 'WEBHOOK_ROTATE_FAILED' } : { saved: '1' });
}
