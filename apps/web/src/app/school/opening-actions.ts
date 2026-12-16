'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { requireSchoolContext } from '@/lib/school-context';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function friendlyOpeningError(message: string): string {
  if (message.includes('OPENING_MFA_REQUIRED')) return 'Vérification MFA (AAL2) requise pour cette action';
  if (message.includes('OPENING_ALREADY_SUBMITTED')) return 'Une demande est déjà en cours d\u2019examen';
  if (message.includes('OPENING_NOT_AVAILABLE')) return 'Ouverture indisponible dans l\u2019état actuel de l\u2019établissement';
  if (message.includes('OPENING_NOT_FOUND')) return 'Accès refusé ou demande introuvable';
  if (message.includes('OPENING_VERSION_CHANGED')) return 'La demande a changé de version — rechargez la page';
  return message.slice(0, 160);
}

function dest(schoolId: string, extra: string): string {
  return `/school/dashboard?school=${encodeURIComponent(schoolId)}&${extra}`;
}

/** M01-017 : soumission (ou resoumission) de la demande d'ouverture par le propriétaire/DG habilité. */
export async function submitOpening(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  if (!z.string().uuid().safeParse(schoolId).success) {
    redirect('/school/dashboard?error=' + encodeURIComponent('Établissement invalide'));
  }
  const { db, school } = await requireSchoolContext(schoolId, undefined, 'mutation');
  if (!school) redirect(dest(schoolId, 'error=' + encodeURIComponent('Aucun établissement accessible')));
  if (!(school as any).opening_review_required || (school as any).status !== 'draft') {
    redirect(dest(schoolId, 'error=' + encodeURIComponent('Ouverture indisponible dans l\u2019état actuel')));
  }
  const { data: version, error } = await db.rpc('school_opening_submit', { p_school: school.id });
  if (error) {
    redirect(dest(schoolId, 'error=' + encodeURIComponent(friendlyOpeningError(error.message))));
  }
  revalidatePath('/school/dashboard');
  redirect(dest(schoolId, `saved=opening-submitted-v${String(version ?? '')}`));
}

/** Confirmation propriétaire d'une demande soumise par un délégué (RPC school_opening_confirm). */
export async function confirmOpening(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  const version = Number(field(formData, 'version'));
  if (!z.string().uuid().safeParse(schoolId).success || !Number.isInteger(version) || version < 1) {
    redirect('/school/dashboard?error=' + encodeURIComponent('Demande invalide'));
  }
  const { db, school } = await requireSchoolContext(schoolId, undefined, 'mutation');
  if (!school) redirect(dest(schoolId, 'error=' + encodeURIComponent('Aucun établissement accessible')));
  const { error } = await db.rpc('school_opening_confirm', { p_school: school.id, p_version: version });
  if (error) {
    redirect(dest(schoolId, 'error=' + encodeURIComponent(friendlyOpeningError(error.message))));
  }
  revalidatePath('/school/dashboard');
  redirect(dest(schoolId, 'saved=opening-confirmed'));
}

/** Ouverture séparée des accès familles après approbation (RPC school_opening_enable_families). */
export async function enableFamiliesOpening(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  if (!z.string().uuid().safeParse(schoolId).success) {
    redirect('/school/dashboard?error=' + encodeURIComponent('Établissement invalide'));
  }
  const { db, school } = await requireSchoolContext(schoolId, undefined, 'mutation');
  if (!school) redirect(dest(schoolId, 'error=' + encodeURIComponent('Aucun établissement accessible')));
  const { error } = await db.rpc('school_opening_enable_families', { p_school: school.id });
  if (error) {
    redirect(dest(schoolId, 'error=' + encodeURIComponent(friendlyOpeningError(error.message))));
  }
  revalidatePath('/school/dashboard');
  redirect(dest(schoolId, 'saved=families-open'));
}
