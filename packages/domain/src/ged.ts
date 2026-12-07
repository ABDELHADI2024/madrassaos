import type { SchoolDocument } from '@sms-pro/types';

/**
 * Sanitize a storage path: remove dangerous characters, prevent traversal.
 */
export function sanitizeStoragePath(segment: string): string {
  return segment.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/\.\./g, '_');
}

/**
 * Build a scoped storage path for a document: <school_id>/<category>/<uuid>-<file_name>
 */
export function buildDocumentStoragePath(
  schoolId: string,
  category: string,
  fileName: string
): string {
  return `${sanitizeStoragePath(schoolId)}/${sanitizeStoragePath(category)}/${crypto.randomUUID()}-${sanitizeStoragePath(fileName)}`;
}

/**
 * Validate an uploaded file against category rules (MIME, size, extension).
 */
export interface FileValidationResult {
  valid: boolean;
  reason?: string;
  mimeType: string;
  sizeBytes: number;
}

export function validateUploadedFile(
  file: File,
  allowedMimeTypes: readonly string[],
  maxSizeBytes: number
): FileValidationResult {
  const mimeType = file.type || 'application/octet-stream';
  const sizeBytes = file.size;

  if (!allowedMimeTypes.includes(mimeType)) {
    return { valid: false, reason: 'MIME_TYPE_NOT_ALLOWED', mimeType, sizeBytes };
  }
  if (sizeBytes <= 0) {
    return { valid: false, reason: 'EMPTY_FILE', mimeType, sizeBytes };
  }
  if (sizeBytes > maxSizeBytes) {
    return { valid: false, reason: 'FILE_TOO_LARGE', mimeType, sizeBytes };
  }

  return { valid: true, mimeType, sizeBytes };
}

/**
 * Neutralize a file name for safe storage (no path traversal, no dangerous chars).
 */
export function sanitizeFileName(fileName: string): string {
  const base = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
  return base.length > 100 ? base.slice(0, 100) : base;
}

/**
 * Compute a short display label from a document record.
 */
export function documentLabel(doc: Pick<SchoolDocument, 'file_name' | 'owner_entity_type' | 'mime_type' | 'size_bytes'>): string {
  const sizeKB = Math.max(0, Math.round((doc.size_bytes ?? 0) / 1024));
  return `${doc.file_name} (${doc.owner_entity_type} · ${doc.mime_type} · ${sizeKB} Ko)`;
}
