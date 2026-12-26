import { useState } from 'react';

const EMPTY = { company: '', role: '', followUpDate: '', notes: '' };

// Used for both adding (no `initial`) and editing an existing application.
export default function ApplicationForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => (initial ? {
    company: initial.company,
    role: initial.role,
    followUpDate: initial.followUpDate?.slice(0, 10) || '',
    notes: initial.notes,
  } : EMPTY));
  const [saving, setSaving] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onSave({ ...form, followUpDate: form.followUpDate || null });
    if (saved) setForm(EMPTY); // keep the input if saving failed
    setSaving(false);
  }

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  return (
    <form onSubmit={submit}>
      <h2>{initial ? 'Edit application' : 'New application'}</h2>
      <label>Company<input {...bind('company')} required maxLength={80} placeholder="e.g. Infosys" /></label>
      <label>Role<input {...bind('role')} required maxLength={80} placeholder="e.g. MERN Developer" /></label>
      <label>Follow up on<input type="date" {...bind('followUpDate')} /></label>
      <label>Notes<textarea rows="3" {...bind('notes')} maxLength={500} placeholder="Referral, contact, next step" /></label>

      <div className="char-counter">{form.notes.length} / 500 characters</div>
      <button className="primary" disabled={saving}>
        {saving ? 'Saving…' : initial ? 'Save changes' : 'Add application'}
      </button>
      {initial && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
