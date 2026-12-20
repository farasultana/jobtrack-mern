import React, { useEffect, useState } from 'react';
import { emptyApplication, STATUSES } from './applicationUtils';

export default function ApplicationForm({ current, onSave, onCancel, saving }) {
  const [form, setForm] = useState(emptyApplication);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    setForm(current ? {
      company: current.company, role: current.role, location: current.location || '',
      status: current.status, appliedDate: current.appliedDate, notes: current.notes || ''
    } : emptyApplication());
    setErrors({});
    setMessage('');
  }, [current]);

  function change(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined }));
    setMessage('');
  }

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    setErrors({});
    setMessage('');
    try {
      await onSave(form);
    } catch (error) {
      setErrors(error.fields || {});
      setMessage(error.message);
    }
  }

  const field = (name, label, props = {}) => (
    <label className="field">
      <span>{label}{props.required && <span className="required"> *</span>}</span>
      <input {...props} name={name} value={form[name]} onChange={change}
        aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? name + '-error' : undefined} />
      {errors[name] && <small id={name + '-error'} className="field-error">{errors[name]}</small>}
    </label>
  );

  return <section className="panel form-panel" aria-labelledby="form-title">
    <div className="section-heading">
      <h2 id="form-title">{current ? 'Edit application' : 'New application'}</h2>
      <p>{current ? 'Update your application details.' : 'Keep a record of a role you applied for.'}</p>
    </div>
    <form onSubmit={submit}>
      {field('company', 'Company', { required: true, maxLength: 100, placeholder: 'e.g. Frigga Cloud' })}
      {field('role', 'Role', { required: true, maxLength: 100, placeholder: 'e.g. Software Developer Intern' })}
      {field('location', 'Location', { maxLength: 100, placeholder: 'e.g. Hyderabad / Remote' })}
      <div className="form-pair">
        <label className="field"><span>Status</span>
          <select name="status" value={form.status} onChange={change}>
            {STATUSES.map(status => <option key={status}>{status}</option>)}
          </select>
          {errors.status && <small className="field-error">{errors.status}</small>}
        </label>
        {field('appliedDate', 'Date applied', { type: 'date', required: true })}
      </div>
      <label className="field"><span>Notes <small>(optional)</small></span>
        <textarea name="notes" rows="3" maxLength="500" value={form.notes} onChange={change}
          placeholder="Next steps, interview details…" />
        {errors.notes && <small className="field-error">{errors.notes}</small>}
      </label>
      {message && <p className="alert error" role="alert">{message}</p>}
      <div className="form-actions">
        <button className="primary" type="submit" disabled={saving}>
          {saving ? 'Saving…' : current ? 'Save changes' : 'Add application'}
        </button>
        {current && <button type="button" className="secondary" onClick={onCancel} disabled={saving}>Cancel</button>}
      </div>
    </form>
  </section>;
}
