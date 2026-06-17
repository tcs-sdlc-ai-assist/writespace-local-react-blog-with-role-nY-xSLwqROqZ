const USERS_KEY = 'writespace_users';
const POSTS_KEY = 'writespace_posts';
const SESSION_KEY = 'writespace_session';

/**
 * Retrieve all users from localStorage.
 * @returns {Array<{id: string, displayName: string, username: string, password: string, role: string, createdAt: string}>}
 */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Add a user object to the users array in localStorage.
 * @param {{id: string, displayName: string, username: string, password: string, role: string, createdAt: string}} user
 */
export function addUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Delete a user by id from localStorage.
 * @param {string} userId
 */
export function deleteUser(userId) {
  const users = getUsers();
  const filtered = users.filter((u) => u.id !== userId);
  localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
}

/**
 * Retrieve all posts from localStorage.
 * @returns {Array<{id: string, title: string, content: string, createdAt: string, authorId: string, authorName: string}>}
 */
export function getPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Add a post object to the posts array in localStorage.
 * @param {{id: string, title: string, content: string, createdAt: string, authorId: string, authorName: string}} post
 */
export function addPost(post) {
  const posts = getPosts();
  posts.push(post);
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

/**
 * Update an existing post by replacing the entry with the matching id.
 * @param {{id: string, title: string, content: string, createdAt: string, authorId: string, authorName: string}} updatedPost
 */
export function updatePost(updatedPost) {
  const posts = getPosts();
  const updated = posts.map((p) => (p.id === updatedPost.id ? updatedPost : p));
  localStorage.setItem(POSTS_KEY, JSON.stringify(updated));
}

/**
 * Delete a post by id from localStorage.
 * @param {string} postId
 */
export function deletePost(postId) {
  const posts = getPosts();
  const filtered = posts.filter((p) => p.id !== postId);
  localStorage.setItem(POSTS_KEY, JSON.stringify(filtered));
}

/**
 * Retrieve the current session from localStorage.
 * @returns {{userId: string, username: string, displayName: string, role: string} | null}
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Save a session object to localStorage.
 * @param {{userId: string, username: string, displayName: string, role: string}} session
 */
export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Remove the current session from localStorage.
 */
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
