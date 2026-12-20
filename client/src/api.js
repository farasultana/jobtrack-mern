const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(API_URL + path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers }
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection and try again.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    const error = new Error(data?.message || 'The server returned an unexpected response.');
    error.fields = data?.errors || {};
    throw error;
  }
  return data;
}

export const api = {
  list: () => request('/applications'),
  create: (application) => request('/applications', {
    method: 'POST', body: JSON.stringify(application)
  }),
  update: (id, application) => request('/applications/' + id, {
    method: 'PUT', body: JSON.stringify(application)
  }),
  remove: (id) => request('/applications/' + id, { method: 'DELETE' })
};
