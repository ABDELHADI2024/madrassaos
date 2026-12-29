export function describeError(error, fallback = 'Erreur inconnue') {
  if (!error) return fallback;
  if (typeof error === 'string') return error;
  const parts = [];
  if (error.code) parts.push(String(error.code));
  if (error.status) parts.push(`HTTP ${error.status}`);
  if (error.message) parts.push(String(error.message));
  if (error.error_description) parts.push(String(error.error_description));
  if (error.details) parts.push(String(error.details));
  if (error.hint) parts.push(String(error.hint));
  if (parts.length === 0 && error.name) parts.push(String(error.name));
  return parts.join(' — ') || fallback;
}

export class AppError extends Error {
  constructor(message, options = {}) {
    super(message);
    this.name = 'AppError';
    this.code = options.code ?? null;
    this.cause = options.cause ?? null;
  }
}
