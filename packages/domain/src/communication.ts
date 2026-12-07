export type MessageAudienceScope = 'direct' | 'school' | 'class';
export type NotificationChannel = 'in_app' | 'email' | 'sms' | 'push';
export type NotificationCategory =
  | 'absence_late'
  | 'finance_due'
  | 'payment_receipt'
  | 'announcement'
  | 'homework'
  | 'info';

export function validateMessagePayload(input: {
  isAnnouncement: boolean;
  audienceScope: MessageAudienceScope;
  recipientUserId?: string | null;
  targetClassId?: string | null;
  subject: string;
  body: string;
}): { valid: boolean; reason?: string } {
  if (!input.subject.trim() || input.subject.trim().length < 2) {
    return { valid: false, reason: 'SUBJECT_TOO_SHORT' };
  }
  if (!input.body.trim()) {
    return { valid: false, reason: 'BODY_REQUIRED' };
  }
  if (!input.isAnnouncement) {
    if (!input.recipientUserId) return { valid: false, reason: 'RECIPIENT_REQUIRED' };
    return { valid: true };
  }
  if (input.audienceScope === 'class' && !input.targetClassId) {
    return { valid: false, reason: 'TARGET_CLASS_REQUIRED' };
  }
  if (input.audienceScope === 'direct') {
    return { valid: false, reason: 'ANNOUNCEMENT_CANNOT_BE_DIRECT' };
  }
  return { valid: true };
}

export function canUserReadMessage(params: {
  userId: string;
  isManagement: boolean;
  userClassIds: readonly string[];
  now?: Date;
  message: {
    sender_user_id: string;
    recipient_user_id: string | null;
    is_announcement: boolean;
    audience_scope: MessageAudienceScope;
    target_class_id: string | null;
    status: 'draft' | 'published' | 'archived';
    expires_at: string | null;
  };
}): boolean {
  const { userId, isManagement, userClassIds, message } = params;
  if (isManagement || message.sender_user_id === userId) return true;
  if (!message.is_announcement) {
    return message.recipient_user_id === userId;
  }
  if (message.status !== 'published') return false;
  if (message.expires_at && new Date(message.expires_at) <= (params.now ?? new Date())) {
    return false;
  }
  if (message.audience_scope === 'school') return true;
  if (message.audience_scope === 'class') {
    return Boolean(message.target_class_id && userClassIds.includes(message.target_class_id));
  }
  return false;
}

const MANDATORY_CATEGORIES: ReadonlySet<NotificationCategory> = new Set([
  'absence_late',
  'finance_due',
]);

export function resolveNotificationDelivery(params: {
  channel: NotificationChannel;
  category: NotificationCategory;
  optedOutChannels: ReadonlySet<string>;
  externalProviderConfigured?: boolean;
}): {
  shouldDeliver: boolean;
  deliveryStatus: 'queued' | 'sent' | 'suppressed_opt_out';
  sandboxOnly: boolean;
} {
  const isMandatory = MANDATORY_CATEGORIES.has(params.category) && params.channel === 'in_app';
  const key = `${params.channel}:${params.category}`;
  if (!isMandatory && params.optedOutChannels.has(key)) {
    return { shouldDeliver: false, deliveryStatus: 'suppressed_opt_out', sandboxOnly: true };
  }
  if (params.channel === 'in_app') {
    return { shouldDeliver: true, deliveryStatus: 'sent', sandboxOnly: false };
  }
  return {
    shouldDeliver: true,
    deliveryStatus: params.externalProviderConfigured ? 'queued' : 'sent',
    sandboxOnly: !params.externalProviderConfigured,
  };
}

export function computeNextRetryState(retryCount: number, maxRetries = 3): {
  canRetry: boolean;
  nextRetryCount: number;
  nextStatus: 'queued' | 'failed';
} {
  if (retryCount >= maxRetries) {
    return { canRetry: false, nextRetryCount: retryCount, nextStatus: 'failed' };
  }
  return { canRetry: true, nextRetryCount: retryCount + 1, nextStatus: 'queued' };
}
