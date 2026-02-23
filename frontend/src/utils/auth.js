// localStorage usage removed — auth is server-backed (HttpOnly cookie). Keep no-op helpers for backward compatibility.
export function saveToken() { /* no-op */ }
export function getToken() { return null; }
export function clearToken() { /* no-op */ }
export function saveUser() { /* no-op */ }
export function getUser() { return null; }
export function clearUser() { /* no-op */ }
export async function getCurrentUser(apiGetCurrentUser) { if (apiGetCurrentUser) return apiGetCurrentUser(); return null; }
