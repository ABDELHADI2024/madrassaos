'use server';

import { requireAnySchoolPermission, requireSchoolPermission } from '@/lib/rbac';
import { startCircuitInstance } from '@/lib/workflows';
import { computeStockAfterMovement, hasTransportCapacity } from '@sms-pro/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function assertModuleEnabled(enabledModules: string[] | null | undefined, code: string) {
  if (Array.isArray(enabledModules) && !enabledModules.includes(code)) {
    throw new Error(`MODULE_DISABLED:${code}`);
  }
}

function redirectLog(path: string, schoolId: string, extra: { saved?: string; error?: string }): never {
  const sp = new URLSearchParams();
  if (schoolId) sp.set('school', schoolId);
  if (extra.saved) sp.set('saved', extra.saved);
  if (extra.error) sp.set('error', extra.error);
  redirect(`${path}?${sp.toString()}`);
}

export async function createTransportRoute(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school } = await requireAnySchoolPermission(school_id, ['transport.manage', 'logistics.manage'], 'mutation');
  assertModuleEnabled(school.enabled_modules, 'M07');

  const schema = z.object({
    code: z.string().min(1).max(20),
    label: z.string().min(2).max(100),
    driver_name: z.string().max(100).nullable().optional(),
    vehicle_plate: z.string().max(20).nullable().optional(),
    capacity: z.coerce.number().int().positive().default(30),
  });

  const parsed = schema.safeParse({
    code: field(formData, 'code'),
    label: field(formData, 'label'),
    driver_name: field(formData, 'driver_name') || null,
    vehicle_plate: field(formData, 'vehicle_plate') || null,
    capacity: field(formData, 'capacity') || 30,
  });

  if (!parsed.success) {
    redirectLog('/school/logistics/transport', school_id, {
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  const { error } = await db.from('transport_routes').insert({ school_id, ...parsed.data });
  revalidatePath('/school/logistics/transport');
  redirectLog('/school/logistics/transport', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createTransportEnrollment(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school } = await requireAnySchoolPermission(school_id, ['transport.manage', 'logistics.manage'], 'mutation');
  assertModuleEnabled(school.enabled_modules, 'M07');

  const route_id = field(formData, 'route_id');
  const student_id = field(formData, 'student_id');
  const stop_name = field(formData, 'stop_name');

  if (!route_id || !student_id || !stop_name) {
    redirectLog('/school/logistics/transport', school_id, { error: 'Circuit, élève et arrêt requis' });
  }

  const [{ data: route }, { count }] = await Promise.all([
    db.from('transport_routes').select('capacity').eq('id', route_id).eq('school_id', school_id).maybeSingle(),
    db
      .from('transport_enrollments')
      .select('id', { count: 'exact', head: true })
      .eq('school_id', school_id)
      .eq('route_id', route_id)
      .eq('active', true),
  ]);

  if (!route || !hasTransportCapacity(count ?? 0, route.capacity)) {
    redirectLog('/school/logistics/transport', school_id, { error: 'Capacité du circuit atteinte' });
  }

  const { error } = await db
    .from('transport_enrollments')
    .upsert({ school_id, route_id, student_id, stop_name, active: true }, { onConflict: 'route_id,student_id' });

  if (!error) {
    await startCircuitInstance(db, school_id, 'transport', `Transport arrêt ${stop_name}`, null, { route_id, student_id, stop_name });
  }

  revalidatePath('/school/logistics/transport');
  redirectLog('/school/logistics/transport', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createCanteenMenu(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school } = await requireAnySchoolPermission(school_id, ['canteen.manage', 'logistics.manage'], 'mutation');
  assertModuleEnabled(school.enabled_modules, 'M08');

  const menu_date = field(formData, 'menu_date');
  const title = field(formData, 'title');
  const itemsRaw = field(formData, 'items');
  const items = itemsRaw ? itemsRaw.split(',').map((s) => s.trim()).filter(Boolean) : [];

  if (!menu_date || title.length < 2) {
    redirectLog('/school/logistics/canteen', school_id, { error: 'Date et titre requis' });
  }

  const { error } = await db.from('canteen_menus').upsert(
    { school_id, menu_date, title, items },
    { onConflict: 'school_id,menu_date' }
  );

  revalidatePath('/school/logistics/canteen');
  redirectLog('/school/logistics/canteen', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createCanteenReservation(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school } = await requireAnySchoolPermission(school_id, ['canteen.manage', 'logistics.manage'], 'mutation');
  assertModuleEnabled(school.enabled_modules, 'M08');

  const student_id = field(formData, 'student_id');
  const service_date = field(formData, 'service_date');

  if (!student_id || !service_date) {
    redirectLog('/school/logistics/canteen', school_id, { error: 'Élève et date requis' });
  }

  const { error } = await db
    .from('canteen_reservations')
    .upsert({ school_id, student_id, service_date, status: 'reserved' }, { onConflict: 'student_id,service_date' });

  if (!error) {
    await startCircuitInstance(db, school_id, 'cantine', `Cantine ${service_date}`, null, { student_id, service_date });
  }

  revalidatePath('/school/logistics/canteen');
  redirectLog('/school/logistics/canteen', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function recordConsumption(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const status = field(formData, 'status') === 'cancelled' ? 'cancelled' : 'consumed';
  const { db, school } = await requireAnySchoolPermission(school_id, ['canteen.manage', 'logistics.manage'], 'mutation');
  assertModuleEnabled(school.enabled_modules, 'M08');

  const { error } = await db
    .from('canteen_reservations')
    .update({ status })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/logistics/canteen');
  redirectLog('/school/logistics/canteen', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createLibraryBook(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school } = await requireAnySchoolPermission(school_id, ['library.manage', 'logistics.manage'], 'mutation');
  assertModuleEnabled(school.enabled_modules, 'M09');

  const isbn = field(formData, 'isbn') || null;
  const title = field(formData, 'title');
  const author = field(formData, 'author') || 'Auteur non précisé';
  const copies_total = Math.max(1, Number(field(formData, 'copies_total') || 1));

  if (title.length < 2) {
    redirectLog('/school/logistics/library', school_id, { error: 'Titre requis' });
  }

  const { error } = await db.from('library_books').insert({
    school_id,
    isbn,
    title,
    author,
    copies_total,
    copies_available: copies_total,
  });

  revalidatePath('/school/logistics/library');
  redirectLog('/school/logistics/library', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createLibraryLoan(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const book_id = field(formData, 'book_id');
  const borrower_profile_id = field(formData, 'borrower_profile_id');
  const due_date = field(formData, 'due_date');
  const { db, school } = await requireAnySchoolPermission(school_id, ['library.manage', 'logistics.manage'], 'mutation');
  assertModuleEnabled(school.enabled_modules, 'M09');

  const { error } = await db.rpc('sms_borrow_library_book', {
    p_school_id: school_id,
    p_book_id: book_id,
    p_borrower_profile_id: borrower_profile_id,
    p_due_date: due_date,
  });

  if (!error) {
    await startCircuitInstance(db, school_id, 'bibliotheque', `Emprunt livre ${book_id.slice(0, 8)}`, null, { book_id, borrower_profile_id, due_date });
  }

  revalidatePath('/school/logistics/library');
  redirectLog('/school/logistics/library', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function returnLibraryBook(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const loan_id = field(formData, 'loan_id');
  const { db, school } = await requireAnySchoolPermission(school_id, ['library.manage', 'logistics.manage'], 'mutation');
  assertModuleEnabled(school.enabled_modules, 'M09');

  const { error } = await db.rpc('sms_return_library_book', {
    p_school_id: school_id,
    p_loan_id: loan_id,
  });

  revalidatePath('/school/logistics/library');
  redirectLog('/school/logistics/library', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createInventoryItem(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user } = await requireSchoolPermission(school_id, 'logistics.manage', 'mutation');

  const { error } = await db.from('logistics_inventory').insert({
    school_id,
    item_code: field(formData, 'item_code'),
    label: field(formData, 'label'),
    category: field(formData, 'category') || 'matériel',
    quantity_on_hand: Math.max(0, Number(field(formData, 'quantity_on_hand') || 0)),
    min_alert_threshold: Math.max(0, Number(field(formData, 'min_alert_threshold') || 0)),
    location: field(formData, 'location') || null,
    created_by: user.id,
  });

  revalidatePath('/school/logistics/facilities');
  redirectLog('/school/logistics/facilities', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function recordStockMovement(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const inventory_id = field(formData, 'inventory_id');
  const movement_type = field(formData, 'movement_type') as 'in' | 'out' | 'adjustment' | 'transfer';
  const quantity = Number(field(formData, 'quantity'));
  const notes = field(formData, 'notes') || null;
  const { db, user } = await requireSchoolPermission(school_id, 'logistics.manage', 'mutation');

  const { data: item } = await db
    .from('logistics_inventory')
    .select('quantity_on_hand')
    .eq('id', inventory_id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (!item) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'Article introuvable' });
  }

  let nextQty = 0;
  try {
    nextQty = computeStockAfterMovement(item.quantity_on_hand, movement_type, quantity);
  } catch (err) {
    redirectLog('/school/logistics/facilities', school_id, {
      error: err instanceof Error ? err.message : 'Mouvement invalide',
    });
  }

  const { error: movErr } = await db.from('logistics_movements').insert({
    school_id,
    inventory_id,
    movement_type,
    quantity,
    notes,
    created_by: user.id,
  });

  if (!movErr) {
    await db
      .from('logistics_inventory')
      .update({ quantity_on_hand: nextQty, updated_at: new Date().toISOString() })
      .eq('id', inventory_id)
      .eq('school_id', school_id);
  }

  revalidatePath('/school/logistics/facilities');
  redirectLog('/school/logistics/facilities', school_id, movErr ? { error: movErr.message } : { saved: '1' });
}

export async function createFacility(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user } = await requireSchoolPermission(school_id, 'logistics.manage', 'mutation');

  const name = field(formData, 'name');
  if (name.length < 2) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'NOM_SALLE_REQUIS' });
  }

  const capacityRaw = field(formData, 'capacity');
  const capacity = capacityRaw ? Number(capacityRaw) : null;
  if (capacity !== null && (!Number.isFinite(capacity) || capacity < 1 || capacity > 2000)) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'CAPACITE_INVALIDE' });
  }

  const { error } = await db.from('logistics_facilities').insert({
    school_id,
    name,
    type: field(formData, 'type') || 'salle',
    capacity,
    location: field(formData, 'location') || null,
    created_by: user.id,
  });

  revalidatePath('/school/logistics/facilities');
  redirectLog('/school/logistics/facilities', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function updateFacility(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const facility_id = field(formData, 'facility_id');
  const { db } = await requireSchoolPermission(school_id, 'logistics.manage', 'mutation');

  if (!z.string().uuid().safeParse(facility_id).success) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'SALLE_INTROUVABLE' });
  }

  const name = field(formData, 'name');
  if (name.length < 2) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'NOM_SALLE_REQUIS' });
  }

  const capacityRaw = field(formData, 'capacity');
  const capacity = capacityRaw ? Number(capacityRaw) : null;
  if (capacity !== null && (!Number.isFinite(capacity) || capacity < 1 || capacity > 2000)) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'CAPACITE_INVALIDE' });
  }

  const { data: updated, error } = await db
    .from('logistics_facilities')
    .update({
      name,
      type: field(formData, 'type') || 'salle',
      capacity,
      location: field(formData, 'location') || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', facility_id)
    .eq('school_id', school_id)
    .select('id')
    .maybeSingle();

  if (!error && !updated) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'SALLE_INTROUVABLE_OU_ACCES_REFUSE' });
  }

  revalidatePath('/school/logistics/facilities');
  redirectLog('/school/logistics/facilities', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function deleteFacility(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const facility_id = field(formData, 'facility_id');
  const { db } = await requireSchoolPermission(school_id, 'logistics.manage', 'mutation');

  if (!z.string().uuid().safeParse(facility_id).success) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'SALLE_INTROUVABLE' });
  }

  const { data: deleted, error } = await db
    .from('logistics_facilities')
    .delete()
    .eq('id', facility_id)
    .eq('school_id', school_id)
    .select('id')
    .maybeSingle();

  if (!error && !deleted) {
    redirectLog('/school/logistics/facilities', school_id, { error: 'SALLE_INTROUVABLE_OU_ACCES_REFUSE' });
  }

  revalidatePath('/school/logistics/facilities');
  redirectLog('/school/logistics/facilities', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createInfirmaryVisit(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school, user } = await requireAnySchoolPermission(school_id, ['health.manage', 'logistics.manage'], 'mutation');

  const { error } = await db.from('logistics_infirmary').insert({
    school_id,
    student_id: field(formData, 'student_id') || null,
    visit_date: field(formData, 'visit_date') || new Date().toISOString().slice(0, 10),
    reason: field(formData, 'reason'),
    treatment: field(formData, 'treatment') || null,
    nurse_id: user.id,
    status: (field(formData, 'status') || 'resolved') as 'resolved' | 'referred' | 'pending',
  });

  if (!error) {
    await startCircuitInstance(db, school_id, 'sante', `Visite infirmerie ${field(formData, 'visit_date') || new Date().toISOString().slice(0, 10)}`, user.id, { student_id: field(formData, 'student_id') || null, reason: field(formData, 'reason') });
  }

  revalidatePath('/school/logistics/infirmary');
  redirectLog('/school/logistics/infirmary', school_id, error ? { error: error.message } : { saved: '1' });
}
