// detect whether to call the real backend or use local mock storage
const ENV_API = import.meta.env.VITE_API_URL || null;
function isRealApi() {
  return ENV_API && localStorage.getItem('USE_MOCK') !== '1';
}

async function apiFetch(path, opts = {}) {
  const apiBase = isRealApi() ? ENV_API : null;
  const url = (apiBase || '') + path;
  const baseOptions = apiBase ? { credentials: 'include' } : {};
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
      ...baseOptions,
      ...opts,
    });

    if (!res.ok) {
      const text = await res.text();
      let msg = text || res.statusText || `HTTP ${res.status}`;
      try { const j = JSON.parse(text); if (j && j.message) msg = j.message; } catch (e) {}
      throw new Error(msg);
    }

    if (res.status === 204) return {};
    return await res.json();
  } catch (err) {
    // network / CORS failures show a clearer message instead of raw "Failed to fetch"
    if (err instanceof TypeError) {
      throw new Error(`Network error: could not reach backend at ${url} — ${err.message}`);
    }
    throw err;
  }
}

const mockDelay = (ms = 300) => new Promise(r => setTimeout(r, ms));

export async function signup(payload) {
  if (isRealApi()) return apiFetch('/auth/signup', { method: 'POST', body: JSON.stringify(payload) });
  await mockDelay();
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  if (users.find(u => u.email === payload.email)) throw new Error('email_in_use');
  const id = Date.now();
  users.push({ id, ...payload });
  localStorage.setItem('mock_users', JSON.stringify(users));
  // set current mock user (so getCurrentUser works in mock mode)
  localStorage.setItem('user', JSON.stringify({ id, name: payload.name, email: payload.email }));
  return { ok: true };
}

export async function login(payload) {
  if (isRealApi()) return apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
  await mockDelay();
  const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
  const user = users.find(u => u.email === payload.email && u.password === payload.password);
  if (!user) throw new Error('invalid_credentials');
  const token = 'mock-jwt.' + btoa(String(user.id));
  // persist mock current user
  localStorage.setItem('user', JSON.stringify({ id: user.id, name: user.name, email: user.email }));
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

export async function searchTrains(from, to) {
  if (isRealApi()) return apiFetch(`/trains/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
  await mockDelay();
  const trains = JSON.parse(localStorage.getItem('mock_trains') || '[]');
  return trains.filter(t => t.fromStation.toLowerCase() === from.toLowerCase() && t.toStation.toLowerCase() === to.toLowerCase());
}

export async function book(booking) {
  if (isRealApi()) return apiFetch('/bookings', { method: 'POST', body: JSON.stringify(booking) });
  await mockDelay();
  const id = Date.now();
  const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
  const b = { id, ...booking, userId: currentUser ? currentUser.id : null, status: 'CONFIRMED', paymentMethod: booking.paymentMethod || 'cash', paymentStatus: booking.paymentStatus || 'PENDING' };
  const bookings = JSON.parse(localStorage.getItem('mock_bookings') || '[]');
  bookings.push(b);
  localStorage.setItem('mock_bookings', JSON.stringify(bookings));
  return b;
}

export async function processPayment(bookingId, method) {
  if (isRealApi()) return apiFetch(`/bookings/${bookingId}/pay`, { method: 'POST', body: JSON.stringify({ method }) });
  await mockDelay(500);
  const bookings = JSON.parse(localStorage.getItem('mock_bookings') || '[]');
  const idx = bookings.findIndex(b => String(b.id) === String(bookingId));
  if (idx === -1) throw new Error('booking_not_found');
  const txn = 'MOCK-' + Date.now();
  bookings[idx].paymentMethod = method || bookings[idx].paymentMethod || 'card';
  bookings[idx].paymentStatus = 'PAID';
  bookings[idx].transactionId = txn;
  localStorage.setItem('mock_bookings', JSON.stringify(bookings));
  return { ok: true, transactionId: txn, status: 'PAID' };
}

export async function getBooking(id) {
  if (isRealApi()) return apiFetch(`/bookings/${id}`);
  await mockDelay();
  const bookings = JSON.parse(localStorage.getItem('mock_bookings') || '[]');
  return bookings.find(b => String(b.id) === String(id));
}

export async function getMyBookings() {
  if (isRealApi()) return apiFetch('/bookings/me');
  await mockDelay();
  const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
  const bookings = JSON.parse(localStorage.getItem('mock_bookings') || '[]');
  if (!currentUser) return [];
  return bookings
    .filter(b => String(b.userId) === String(currentUser.id))
    .map(b => ({ ...b, user: { id: currentUser.id, name: currentUser.name, email: currentUser.email } }));
}

export async function getCurrentUser() {
  if (isRealApi()) return apiFetch('/auth/me');
  return JSON.parse(localStorage.getItem('user') || 'null');
}

export async function logout() {
  if (isRealApi()) return apiFetch('/auth/logout', { method: 'POST' });
  localStorage.removeItem('user');
  return { ok: true };
}
