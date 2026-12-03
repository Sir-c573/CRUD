// All communication with the backend lives here.
const BASE = '/api/tasks';
const headers = { 'Content-Type': 'application/json' };

async function request(url, options = {}) {
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const getTasks = () => request(BASE);

export const createTask = (task) =>
  request(BASE, { method: 'POST', headers, body: JSON.stringify(task) });

export const updateTask = (id, task) =>
  request(`${BASE}/${id}`, { method: 'PUT', headers, body: JSON.stringify(task) });

export const deleteTask = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
