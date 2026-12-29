/**
 * Nettoie un terme de recherche avant interpolation dans un filtre PostgREST.
 * Les caractères `,`, `.`, `(`, `)` et les jokers `%` `_` permettent d'élargir
 * ou de casser un `.or(...)`.
 */
export function sanitizeIlikeTerm(raw: string | undefined | null, minLength = 2): string | null {
  if (!raw) return null;
  const cleaned = raw
    .trim()
    .replace(/[%_,.()"'\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
  if (cleaned.length < minLength) return null;
  return cleaned;
}
