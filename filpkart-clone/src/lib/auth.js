const BASE_URL = import.meta.env.VITE_STOREFRONT_AUTH_URL || 'https://dummyjson.com';
const REGISTERED_USERS_KEY = 'flipkart_registered_users';

class AuthError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'AuthError';
    this.status = status;
  }
}

/**
 * One-way SHA-256 password hash via Web Crypto API.
 * Passwords are NEVER stored in plaintext — not even for demo accounts.
 */
async function hashPassword(password) {
  const data = new TextEncoder().encode(password + '_flipkart_salt');
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Login via DummyJSON /auth/login.
 * Also checks locally registered users first (for signup flow).
 */
export async function loginUser({ username, password }) {
  // Check locally registered users first (simulated signup)
  const localUsers = getLocalRegisteredUsers();
  const pwHash = await hashPassword(password);
  const localUser = localUsers.find(
    (u) => (u.username === username || u.email === username) && u._pwHash === pwHash
  );

  if (localUser) {
    const { _pwHash, _token, ...safeUser } = localUser;
    return { ...safeUser, token: _token };
  }

  // Fall back to DummyJSON real auth
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new AuthError(
      data.message || 'Invalid username or password',
      res.status
    );
  }

  return res.json();
}

/**
 * Fetch the authenticated user profile.
 * @param {string} token
 */
export async function getMe(token) {
  // Local user — look up by stored secure token
  const localUsers = getLocalRegisteredUsers();
  const localUser = localUsers.find((u) => u._token === token);
  if (localUser) {
    const { _pwHash, _token, ...safeUser } = localUser;
    return safeUser;
  }

  const res = await fetch(`${BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new AuthError('Session expired', 401);
  return res.json();
}

/**
 * Register a new user.
 * Saves user with SHA-256 hashed password + cryptographically random token to localStorage.
 */
export async function registerUser({ firstName, lastName, username, email, password }) {
  const res = await fetch(`${BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstName, lastName, username, email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new AuthError(data.message || 'Registration failed', res.status);
  }

  const pwHash = await hashPassword(password);
  const secureToken = crypto.randomUUID(); // cryptographically random — unguessable

  const newUser = {
    ...data,
    id: `local_${Date.now()}`,
    firstName,
    lastName,
    username,
    email,
    image: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(firstName + ' ' + lastName)}`,
    _pwHash: pwHash,      // SHA-256 hash — password never stored in plaintext
    _token: secureToken,  // random UUID — safe to store
  };

  const existing = getLocalRegisteredUsers();
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify([...existing, newUser]));

  const { _pwHash, _token, ...safeUser } = newUser;
  return { ...safeUser, token: secureToken };
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getLocalRegisteredUsers() {
  try {
    return JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
  } catch {
    return [];
  }
}
