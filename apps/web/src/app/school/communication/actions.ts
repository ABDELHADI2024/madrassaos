'use server';

import { requireSchoolPermission } from '@/lib/rbac';
import {
  resolveNotificationDelivery,
  validateMessagePayload,
  type MessageAudienceScope,
  type NotificationCategory,
  type NotificationChannel,
} from '@sms-pro/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function redirectComm(path: string, schoolId: string, extra: { saved?: string; error?: string }): never {
  const sp = new URLSearchParams();
  if (schoolId) sp.set('school', schoolId);
  if (extra.saved) sp.set('saved', extra.saved);
  if (extra.error) sp.set('error', extra.error);
  redirect(`${path}?${sp.toString()}`);
}

export async function sendMessage(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const returnPath = field(formData, 'return_path') || '/school/communication/messages';
  const { db, user } = await requireSchoolPermission(school_id, 'communication.send', 'mutation');

  const is_announcement = field(formData, 'is_announcement') === 'true';
  const audience_scope = (field(formData, 'audience_scope') || (is_announcement ? 'school' : 'direct')) as MessageAudienceScope;
  const recipient_user_id = field(formData, 'recipient_user_id') || null;
  const target_class_id = field(formData, 'target_class_id') || null;
  const student_id = field(formData, 'student_id') || null;
  const subject = field(formData, 'subject');
  const body = field(formData, 'body');
  const status = (field(formData, 'status') === 'draft' ? 'draft' : 'published') as 'draft' | 'published';
  const rawExpires = field(formData, 'expires_at');
  const expires_at = rawExpires ? new Date(`${rawExpires}T23:59:59Z`).toISOString() : null;
  const idempotency_key = field(formData, 'idempotency_key') || crypto.randomUUID();

  const check = validateMessagePayload({
    isAnnouncement: is_announcement,
    audienceScope: audience_scope,
    recipientUserId: recipient_user_id,
    targetClassId: target_class_id,
    subject,
    body,
  });

  if (!check.valid) {
    redirectComm(returnPath, school_id, { error: check.reason ?? 'Message invalide' });
  }

  if (!is_announcement && recipient_user_id) {
    const { data: activeMember } = await db
      .from('memberships')
      .select('id')
      .eq('school_id', school_id)
      .eq('user_id', recipient_user_id)
      .eq('status', 'active')
      .maybeSingle();

    if (!activeMember) {
      redirectComm(returnPath, school_id, { error: 'Destinataire non membre actif de cet établissement' });
    }
  }

  const { error } = await db.from('messages').insert({
    school_id,
    sender_user_id: user.id,
    recipient_user_id: is_announcement ? null : recipient_user_id,
    student_id,
    subject,
    body,
    is_announcement,
    audience_scope,
    target_class_id: audience_scope === 'class' ? target_class_id : null,
    status: is_announcement ? status : 'published',
    expires_at: is_announcement ? expires_at : null,
    idempotency_key,
  });

  revalidatePath('/school/communication');
  revalidatePath('/school/communication/messages');
  redirectComm(returnPath, school_id, error ? { error: error.message } : { saved: '1' });
}

export async function publishAnnouncement(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const { db } = await requireSchoolPermission(school_id, 'communication.send', 'mutation');

  const { error } = await db
    .from('messages')
    .update({ status: 'published' })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('is_announcement', true);

  revalidatePath('/school/communication');
  redirectComm('/school/communication', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function markMessageRead(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const { db, user } = await requireSchoolPermission(school_id, 'communication.read', 'mutation');

  const { error } = await db
    .from('messages')
    .update({ read_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('recipient_user_id', user.id);

  revalidatePath('/school/communication/messages');
  redirectComm('/school/communication/messages', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function reportMessage(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const message_id = field(formData, 'message_id');
  const reason = field(formData, 'reason');
  const { db, user } = await requireSchoolPermission(school_id, 'communication.read', 'mutation');

  if (!message_id || reason.length < 3) {
    redirectComm('/school/communication/messages', school_id, { error: 'Motif de signalement requis' });
  }

  const { error } = await db.from('message_reports').insert({
    school_id,
    message_id,
    reported_by: user.id,
    reason,
    status: 'pending',
  });

  revalidatePath('/school/communication/messages');
  redirectComm('/school/communication/messages', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function reviewMessageReport(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const status = field(formData, 'status') === 'dismissed' ? 'dismissed' : 'reviewed';
  const { db, user } = await requireSchoolPermission(school_id, 'communication.send', 'mutation');

  const { error } = await db
    .from('message_reports')
    .update({ status, reviewed_by: user.id, reviewed_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/communication/messages');
  redirectComm('/school/communication/messages', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function updateNotificationPreference(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const channel = field(formData, 'channel') as NotificationChannel;
  const category = field(formData, 'category') as NotificationCategory;
  const enabled = field(formData, 'enabled') === 'true';
  const { db, user } = await requireSchoolPermission(school_id, 'communication.read', 'mutation');

  const { error } = await db.from('notification_preferences').upsert(
    {
      school_id,
      user_id: user.id,
      channel,
      category,
      enabled,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'school_id,user_id,channel,category' }
  );

  revalidatePath('/school/communication/notifications');
  redirectComm('/school/communication/notifications', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function queueNotification(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const channel = (field(formData, 'channel') || 'in_app') as NotificationChannel;
  const category = (field(formData, 'category') || 'announcement') as NotificationCategory;
  const message = field(formData, 'message');
  const recipient_user_id = field(formData, 'recipient_user_id') || null;
  const idempotency_key = field(formData, 'idempotency_key') || crypto.randomUUID();

  const { db } = await requireSchoolPermission(school_id, 'communication.send', 'mutation');

  if (message.length < 2) {
    redirectComm('/school/communication/notifications', school_id, { error: 'Message notification requis' });
  }

  let optedOut = new Set<string>();
  if (recipient_user_id) {
    const { data: prefs } = await db
      .from('notification_preferences')
      .select('channel, category, enabled')
      .eq('school_id', school_id)
      .eq('user_id', recipient_user_id)
      .eq('enabled', false);
    optedOut = new Set((prefs ?? []).map((p) => `${p.channel}:${p.category}`));
  }

  const delivery = resolveNotificationDelivery({
    channel,
    category,
    optedOutChannels: optedOut,
    externalProviderConfigured: false,
  });

  const dbType =
    category === 'absence_late' || category === 'finance_due' || category === 'payment_receipt' || category === 'announcement'
      ? category
      : 'info';

  const { error } = await db.from('notifications_log').insert({
    school_id,
    type: dbType,
    channel,
    delivery_status: delivery.deliveryStatus,
    recipient_user_id,
    message,
    idempotency_key,
  });

  revalidatePath('/school/communication/notifications');
  redirectComm('/school/communication/notifications', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function markNotificationRead(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const notification_id = field(formData, 'notification_id');
  const { db, user } = await requireSchoolPermission(school_id, 'communication.read', 'mutation');

  const { error } = await db.from('notification_reads').upsert(
    {
      notification_id,
      user_id: user.id,
      read_at: new Date().toISOString(),
    },
    { onConflict: 'notification_id,user_id' }
  );

  revalidatePath('/school/communication/notifications');
  redirectComm('/school/communication/notifications', school_id, error ? { error: error.message } : { saved: '1' });
}

const taskSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().nullable().optional(),
  assigned_to: z.string().uuid().nullable().optional(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
  due_date: z.string().date().nullable().optional(),
});

export async function createTask(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user } = await requireSchoolPermission(school_id, 'communication.send', 'mutation');

  const parsed = taskSchema.safeParse({
    title: field(formData, 'title'),
    description: field(formData, 'description') || null,
    assigned_to: field(formData, 'assigned_to') || null,
    priority: field(formData, 'priority') || 'normal',
    due_date: field(formData, 'due_date') || null,
  });

  if (!parsed.success) {
    redirectComm('/school/communication', school_id, {
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  const { error } = await db.from('school_tasks').insert({
    school_id,
    title: parsed.data.title,
    description: parsed.data.description,
    assigned_to: parsed.data.assigned_to,
    priority: parsed.data.priority,
    due_date: parsed.data.due_date,
    created_by: user.id,
    status: 'todo',
  });

  revalidatePath('/school/communication');
  revalidatePath('/school/communication/tasks');
  redirectComm('/school/communication', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function updateTaskStatus(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const status = field(formData, 'status') as 'todo' | 'in_progress' | 'done' | 'cancelled';
  const { db } = await requireSchoolPermission(school_id, 'communication.send', 'mutation');

  const { error } = await db
    .from('school_tasks')
    .update({ status })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/communication');
  revalidatePath('/school/communication/tasks');
  redirectComm('/school/communication', school_id, error ? { error: error.message } : { saved: '1' });
}
