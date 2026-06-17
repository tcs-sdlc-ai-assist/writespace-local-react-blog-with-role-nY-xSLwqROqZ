import { getUsers, addUser, setSession, getSession } from './storage.js';

/**
 * Authenticate a user by username and password.
 * Checks the hard-coded admin account first, then registered users in localStorage.
 * @param {string} username
 * @param {string} password
 * @returns {{userId: string, username: string, displayName: string, role: string} | null}
 */
export function login(username, password) {
  if (username === 'admin' && password === 'admin') {
    const session = {
      userId: 'admin',
      username: 'admin',
      displayName: 'Admin',
      role: 'admin',
    };
    setSession(session);
    return session;
  }

  const users = getUsers();
  const matched = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!matched) {
    return null;
  }

  const session = {
    userId: matched.id,
    username: matched.username,
    displayName: matched.displayName,
    role: matched.role,
  };
  setSession(session);
  return session;
}

/**
 * Register a new user. Returns the created session or null if the username is taken.
 * @param {string} displayName
 * @param {string} username
 * @param {string} password
 * @returns {{userId: string, username: string, displayName: string, role: string} | null}
 */
export function register(displayName, username, password) {
  if (username === 'admin') {
    return null;
  }

  const users = getUsers();
  const exists = users.some((u) => u.username === username);

  if (exists) {
    return null;
  }

  const user = {
    id: crypto.randomUUID(),
    displayName,
    username,
    password,
    role: 'user',
    createdAt: new Date().toISOString(),
  };

  addUser(user);

  const session = {
    userId: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
  };
  setSession(session);
  return session;
}

/**
 * Check whether a user session currently exists.
 * @returns {boolean}
 */
export function isAuthenticated() {
  return getSession() !== null;
}

/**
 * Return the current session object, or null if not logged in.
 * @returns {{userId: string, username: string, displayName: string, role: string} | null}
 */
export function getCurrentUser() {
  return getSession();
}

/**
 * Check whether the current session belongs to an admin.
 * @returns {boolean}
 */
export function isAdmin() {
  const s = getSession();
  return s !== null && s.role === 'admin';
}

/**
 * Check whether the current session user is the owner of a given resource.
 * @param {string} authorId
 * @returns {boolean}
 */
export function isOwner(authorId) {
  const s = getSession();
  return s !== null && s.userId === authorId;
}

// Re-export getSession so route guards can import it from the auth module.
export { getSession };
