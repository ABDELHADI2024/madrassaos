import { describe, expect, it } from 'vitest';
import {
  canUserReadMessage,
  computeNextRetryState,
  resolveNotificationDelivery,
  validateMessagePayload,
} from './communication';

describe('LOT-11 Communication & Notifications Domain', () => {
  it('validates direct messages vs school/class announcements', () => {
    expect(
      validateMessagePayload({
        isAnnouncement: false,
        audienceScope: 'direct',
        recipientUserId: null,
        subject: 'Objet',
        body: 'Bonjour',
      })
    ).toEqual({ valid: false, reason: 'RECIPIENT_REQUIRED' });

    expect(
      validateMessagePayload({
        isAnnouncement: true,
        audienceScope: 'class',
        targetClassId: null,
        subject: 'Sortie',
        body: 'Vendredi',
      })
    ).toEqual({ valid: false, reason: 'TARGET_CLASS_REQUIRED' });

    expect(
      validateMessagePayload({
        isAnnouncement: true,
        audienceScope: 'school',
        subject: 'Rentrée',
        body: 'Bienvenue',
      })
    ).toEqual({ valid: true });
  });

  it('enforces class audience, draft visibility, and expiration on announcements', () => {
    const baseMsg = {
      sender_user_id: 'teacher-1',
      recipient_user_id: null,
      is_announcement: true,
      audience_scope: 'class' as const,
      target_class_id: 'cls-a',
      status: 'published' as const,
      expires_at: null,
    };

    expect(
      canUserReadMessage({ userId: 'stu-a', isManagement: false, userClassIds: ['cls-a'], message: baseMsg })
    ).toBe(true);
    expect(
      canUserReadMessage({ userId: 'stu-b', isManagement: false, userClassIds: ['cls-b'], message: baseMsg })
    ).toBe(false);
    expect(
      canUserReadMessage({
        userId: 'stu-a',
        isManagement: false,
        userClassIds: ['cls-a'],
        message: { ...baseMsg, status: 'draft' },
      })
    ).toBe(false);
    expect(
      canUserReadMessage({
        userId: 'stu-a',
        isManagement: false,
        userClassIds: ['cls-a'],
        now: new Date('2026-12-10T00:00:00Z'),
        message: { ...baseMsg, expires_at: '2026-12-01T00:00:00Z' },
      })
    ).toBe(false);
  });

  it('respects opt-out preferences while preserving mandatory in-app notifications and bounded retries', () => {
    const optedOut = new Set(['sms:announcement', 'in_app:absence_late']);

    expect(
      resolveNotificationDelivery({
        channel: 'sms',
        category: 'announcement',
        optedOutChannels: optedOut,
      })
    ).toEqual({ shouldDeliver: false, deliveryStatus: 'suppressed_opt_out', sandboxOnly: true });

    expect(
      resolveNotificationDelivery({
        channel: 'in_app',
        category: 'absence_late',
        optedOutChannels: optedOut,
      })
    ).toEqual({ shouldDeliver: true, deliveryStatus: 'sent', sandboxOnly: false });

    expect(computeNextRetryState(2, 3)).toEqual({ canRetry: true, nextRetryCount: 3, nextStatus: 'queued' });
    expect(computeNextRetryState(3, 3)).toEqual({ canRetry: false, nextRetryCount: 3, nextStatus: 'failed' });
  });
});
