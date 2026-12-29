import { describe, expect, it } from 'vitest';
import { collectAdmissionChecklistFromForm, parseAdmissionChecklist } from './checklist';

describe('parseAdmissionChecklist', () => {
  it('accepts the stored item shape and an empty list', () => {
    expect(parseAdmissionChecklist([])).toEqual([]);
    expect(
      parseAdmissionChecklist([{ label: 'Acte de naissance', required: true, provided: false }])
    ).toEqual([{ label: 'Acte de naissance', required: true, provided: false }]);
  });

  it('rejects unexpected stored values instead of inventing documents', () => {
    expect(parseAdmissionChecklist(null)).toBeNull();
    expect(parseAdmissionChecklist({ label: 'Acte' })).toBeNull();
    expect(parseAdmissionChecklist([{ name: 'Acte', required: true, provided: false }])).toBeNull();
  });
});

describe('collectAdmissionChecklistFromForm', () => {
  it('updates stored items and appends only a user-entered label', () => {
    const form = new FormData();
    form.set('item_count', '1');
    form.set('label_0', 'Acte de naissance');
    form.set('required_0', '1');
    form.set('provided_0', 'on');
    form.set('new_label', 'Photo');
    form.set('new_required', 'on');

    expect(collectAdmissionChecklistFromForm(form)).toEqual([
      { label: 'Acte de naissance', required: true, provided: true },
      { label: 'Photo', required: true, provided: false },
    ]);
  });

  it('does not add a blank new item', () => {
    const form = new FormData();
    form.set('item_count', '0');
    form.set('new_label', '   ');
    expect(collectAdmissionChecklistFromForm(form)).toEqual([]);
  });
});
