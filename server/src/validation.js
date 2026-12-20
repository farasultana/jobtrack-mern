export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
export const MAX_LENGTHS = { company: 100, role: 100, location: 100, notes: 500 };

export function validateApplication(body) {
  const errors = {};
  const data = {};
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: { body: 'Send an application object.' }, data };
  }
  for (const [field, limit] of Object.entries(MAX_LENGTHS)) {
    const value = body[field] ?? '';
    if (typeof value !== 'string') {
      errors[field] = 'Must be text.';
      continue;
    }
    data[field] = value.trim();
    if (['company', 'role'].includes(field) && !data[field]) {
      errors[field] = 'This field is required.';
    } else if (data[field].length > limit) {
      errors[field] = 'Use at most ' + limit + ' characters.';
    }
  }
  data.status = body.status ?? 'Applied';
  if (!STATUSES.includes(data.status)) errors.status = 'Select a valid status.';
  if (typeof body.appliedDate !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(body.appliedDate)) {
    errors.appliedDate = 'Enter a valid date (YYYY-MM-DD).';
  } else {
    const date = new Date(body.appliedDate + 'T00:00:00Z');
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== body.appliedDate) {
      errors.appliedDate = 'Enter a real calendar date.';
    } else {
      data.appliedDate = body.appliedDate;
    }
  }
  return { errors, data };
}

export function isValidId(id) {
  return /^[0-9a-f]{24}$/i.test(id);
}
