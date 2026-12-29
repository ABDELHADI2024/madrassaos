export type AdmissionChecklistItem = {
  label: string;
  required: boolean;
  provided: boolean;
};

const MAX_ITEMS = 50;
const MAX_LABEL = 120;

export function parseAdmissionChecklist(raw: unknown): AdmissionChecklistItem[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_ITEMS) return null;
  const items: AdmissionChecklistItem[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return null;
    const rec = entry as Record<string, unknown>;
    if (typeof rec.label !== 'string') return null;
    const label = rec.label.trim();
    if (!label || label.length > MAX_LABEL) return null;
    if (typeof rec.required !== 'boolean' || typeof rec.provided !== 'boolean') return null;
    items.push({ label, required: rec.required, provided: rec.provided });
  }
  return items;
}

export function collectAdmissionChecklistFromForm(formData: FormData): AdmissionChecklistItem[] | null {
  const countRaw = String(formData.get('item_count') ?? '').trim();
  if (!/^\d+$/.test(countRaw)) return null;
  const count = Number(countRaw);
  if (count > MAX_ITEMS) return null;

  const items: AdmissionChecklistItem[] = [];
  for (let i = 0; i < count; i += 1) {
    const label = String(formData.get(`label_${i}`) ?? '').trim();
    if (!label || label.length > MAX_LABEL) return null;
    const requiredFlag = String(formData.get(`required_${i}`) ?? '');
    const required = requiredFlag === '1' || requiredFlag === 'on';
    const provided = formData.get(`provided_${i}`) === 'on' || formData.get(`provided_${i}`) === '1';
    items.push({ label, required, provided });
  }

  const newLabel = String(formData.get('new_label') ?? '').trim();
  if (newLabel) {
    if (newLabel.length > MAX_LABEL || items.length >= MAX_ITEMS) return null;
    items.push({
      label: newLabel,
      required: formData.get('new_required') === 'on' || formData.get('new_required') === '1',
      provided: formData.get('new_provided') === 'on' || formData.get('new_provided') === '1',
    });
  }

  return items;
}
