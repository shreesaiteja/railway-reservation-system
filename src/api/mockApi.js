// src/api/mockApi.js
const API = import.meta.env.VITE_API_URL || null;

// helper for JSON fetch
async function apiFetch(path, opts = {}) {
  const url = API + path;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    ...opts,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json();
}

const mockDelay = (ms = 300) => new Promise(r => setTimeout(r, ms));

export async function signup(payload) {
  if (API) {
    return apiFetch('/auth/signup', { method: 'POST', body: JSON.stringify(payload) });
  }
  // --- existing mock behavior ---
  await mockDelay();
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  if (users.find(u => u.email === payload.email)) throw new Error('email_in_use');
  const id = Date.now();
  users.push({ id, ...payload });
  localStorage.setItem('mock_users', JSON.stringify(users));
  return { ok: true };
}

export async function login(payload) {
  if (API) {
    return apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
  }
  await mockDelay();
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  const user = users.find(u => u.email === payload.email && u.password === payload.password);
  if (!user) throw new Error('invalid_credentials');
  const token = 'mock-jwt.' + btoa(String(user.id));
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

export async function searchTrains(from, to) {
  if (API) {
    return apiFetch(`/trains/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
  }
  await mockDelay();
  // existing mock train data
  const trains = JSON.parse(localStorage.getItem('mock_trains') || '[]');
  return trains.filter(t => t.fromStation.toLowerCase() === from.toLowerCase() && t.toStation.toLowerCase() === to.toLowerCase());
}

export async function book(booking, token) {
  if (API) {
    return apiFetch('/bookings', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(booking) });
  }
  await mockDelay();
  const id = Date.now();
  const b = { id, ...booking, status: 'CONFIRMED' };
  const bookings = JSON.parse(localStorage.getItem('mock_bookings') || '[]');
  bookings.push(b);
  localStorage.setItem('mock_bookings', JSON.stringify(bookings));
  return b;
}

export async function getBooking(id, token) {
  if (API) {
    return apiFetch(`/bookings/${id}`, { headers: { Authorization: `Bearer ${token}` } });
  }
  await mockDelay();
  const bookings = JSON.parse(localStorage.getItem('mock_bookings') || '[]');
  return bookings.find(b => String(b.id) === String(id));
}