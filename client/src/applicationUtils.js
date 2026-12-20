export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export function today() {
  const date = new Date();
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

export function emptyApplication() {
  return { company: '', role: '', location: '', status: 'Applied', appliedDate: today(), notes: '' };
}

export function formatDate(date) {
  return new Date(date + 'T00:00:00Z').toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
  });
}
