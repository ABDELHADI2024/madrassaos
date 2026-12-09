export type NotificationCategory = 'info'|'absence_late'|'finance_due'|'payment_receipt'|'announcement';
export function isQuietHour(now: string, start: string|null, end: string|null): boolean {
 if (!start || !end) return false;
 const t=now.slice(0,5), a=start.slice(0,5), b=end.slice(0,5);
 return a===b || (a<b ? t>=a && t<b : t>=a || t<b);
}
export function notificationText(category: NotificationCategory): string {
 const labels: Record<NotificationCategory,string>={info:'Une information pédagogique est disponible.',absence_late:'Une information de présence est disponible.',finance_due:'Une facture est disponible.',payment_receipt:'Une information de paiement est disponible.',announcement:'Une annonce est disponible.'};
 return labels[category]+' Consultez votre espace MadrassaOS.';
}
