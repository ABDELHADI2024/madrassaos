import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const HORIZON = {
  ink: '#10243A',
  inkSoft: '#334155',
  inkMuted: '#64748B',
  line: '#DCE4ED',
  bg: '#F4F7FB',
  surface: '#FFFFFF',
  primary: '#087F78',
  primarySoft: '#E8F5F1',
  danger: '#B91C1C',
  dangerSoft: '#FEF2F2',
  warning: '#B45309',
  warningSoft: '#FFFBEB',
  success: '#047857',
  successSoft: '#ECFDF5',
} as const;

export function LoadingState({ label }: { label: string }) {
  return (
    <View style={styles.centerBox} accessibilityRole="progressbar" accessibilityLabel={label}>
      <ActivityIndicator size="small" color={HORIZON.primary} />
      <Text style={styles.mutedText}>{label}</Text>
    </View>
  );
}

export function ErrorState({
  message,
  retryLabel,
  onRetry,
}: {
  message: string;
  retryLabel: string;
  onRetry: () => void;
}) {
  return (
    <View style={styles.errorBox} accessibilityRole="alert">
      <Text style={styles.errorText}>{message}</Text>
      <TouchableOpacity
        style={styles.retryBtn}
        onPress={onRetry}
        accessibilityRole="button"
        accessibilityLabel={retryLabel}
      >
        <Text style={styles.retryText}>{retryLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}

export function OfflineBanner({ message }: { message: string }) {
  return (
    <View style={styles.offlineBanner} accessibilityRole="alert">
      <Text style={styles.offlineText}>{message}</Text>
    </View>
  );
}

export function EmptyState({ message, isRtl }: { message: string; isRtl: boolean }) {
  return (
    <View style={styles.emptyBox}>
      <Text style={[styles.mutedText, isRtl && styles.rtlText]}>{message}</Text>
    </View>
  );
}

export function ContextualEmptyState({
  icon,
  title,
  description,
  roleLine,
  schoolLine,
  role,
  schoolName,
  schoolDetails,
  isRtl,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  roleLine: string;
  schoolLine: string;
  role: string;
  schoolName: string | null;
  schoolDetails: string | null;
  isRtl: boolean;
}) {
  return (
    <View style={styles.contextualEmptyBox}>
      <Ionicons name={icon} size={28} color={HORIZON.primary} />
      <Text style={[styles.contextualEmptyTitle, isRtl && styles.rtlText]}>{title}</Text>
      <Text style={[styles.contextualEmptyText, isRtl && styles.rtlText]}>{description}</Text>
      <Text style={[styles.contextualEmptyDetail, isRtl && styles.rtlText]}>
        {roleLine} {role}
      </Text>
      {schoolName ? (
        <Text style={[styles.contextualEmptyDetail, isRtl && styles.rtlText]}>
          {schoolLine} {schoolName}
          {schoolDetails ? ` · ${schoolDetails}` : ''}
        </Text>
      ) : null}
    </View>
  );
}

export function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone: 'neutral' | 'success' | 'warning' | 'danger';
}) {
  const palette =
    tone === 'success'
      ? { bg: HORIZON.successSoft, fg: HORIZON.success }
      : tone === 'warning'
        ? { bg: HORIZON.warningSoft, fg: HORIZON.warning }
        : tone === 'danger'
          ? { bg: HORIZON.dangerSoft, fg: HORIZON.danger }
          : { bg: HORIZON.bg, fg: HORIZON.inkSoft };

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.badgeText, { color: palette.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centerBox: {
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  mutedText: {
    fontSize: 13,
    color: HORIZON.inkMuted,
  },
  rtlText: {
    textAlign: 'right',
  },
  errorBox: {
    backgroundColor: HORIZON.dangerSoft,
    borderColor: '#FCA5A5',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },
  errorText: {
    fontSize: 13,
    color: HORIZON.danger,
  },
  retryBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: HORIZON.danger,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  offlineBanner: {
    backgroundColor: HORIZON.warningSoft,
    borderColor: '#FCD34D',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  offlineText: {
    fontSize: 12,
    color: HORIZON.warning,
    fontWeight: '600',
  },
  emptyBox: {
    paddingVertical: 14,
  },
  contextualEmptyBox: {
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 10,
    gap: 8,
  },
  contextualEmptyTitle: {
    color: HORIZON.ink,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  contextualEmptyText: {
    color: HORIZON.inkMuted,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  contextualEmptyDetail: {
    color: HORIZON.inkSoft,
    fontSize: 12,
    textAlign: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
