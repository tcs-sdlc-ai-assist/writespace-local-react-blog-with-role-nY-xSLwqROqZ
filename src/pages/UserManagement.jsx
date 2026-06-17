import { useState } from 'react';
import Navbar from '../components/Navbar';
import UserRow from '../components/UserRow';
import { getUsers, addUser, deleteUser } from '../utils/storage';
import { getSession } from '../utils/auth';

/** Hard-coded admin user shown at the top of the users list. */
const HARDCODED_ADMIN = {
  id: 'admin',
  displayName: 'Admin',
  username: 'admin',
  role: 'admin',
  createdAt: 'System',
};

/** Initial (empty) form state. */
const EMPTY_FORM = {
  displayName: '',
  username: '',
  password: '',
  confirmPassword: '',
};

/**
 * UserManagement — admin-only page for creating and managing users.
 * Route: /users
 */
export default function UserManagement() {
  const session = getSession();

  const [users, setUsers] = useState(() => getUsers());
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  /** Refresh the users list from localStorage. */
  function refreshUsers() {
    setUsers(getUsers());
  }

  /**
   * Update a single form field.
   * @param {import('react').ChangeEvent<HTMLInputElement>} e
   */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  /**
   * Validate and submit the create-user form.
   * @param {import('react').FormEvent<HTMLFormElement>} e
   */
  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const { displayName, username, password, confirmPassword } = form;

    /* ---- validation ---- */
    if (!displayName.trim() || !username.trim() || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    /* Username uniqueness — also block the reserved 'admin' username */
    const lowerUsername = username.trim().toLowerCase();
    if (lowerUsername === 'admin') {
      setError('The username "admin" is reserved.');
      return;
    }

    const existing = getUsers();
    if (existing.some((u) => u.username.toLowerCase() === lowerUsername)) {
      setError('Username is already taken.');
      return;
    }

    /* ---- create user ---- */
    const newUser = {
      id: crypto.randomUUID(),
      displayName: displayName.trim(),
      username: username.trim(),
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
    };

    addUser(newUser);
    refreshUsers();
    setForm(EMPTY_FORM);
    setSuccess(`User "${newUser.displayName}" created successfully.`);
  }

  /**
   * Delete a user after confirmation.
   * @param {string} userId
   */
  function handleDelete(userId) {
    const confirmed = window.confirm('Are you sure you want to delete this user?');
    if (!confirmed) return;

    deleteUser(userId);
    refreshUsers();
  }

  /* Total count includes the hard-coded admin */
  const totalUsers = users.length + 1;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Offset for fixed navbar */}
      <main className="max-w-7xl mx-auto px-4 py-8 pt-24">
        {/* Page title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8">User Management</h1>

        {/* ---------------------------------------------------------------- */}
        {/*  Create User Card                                                */}
        {/* ---------------------------------------------------------------- */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Create New User</h2>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Display Name */}
              <div>
                <label
                  htmlFor="create-displayName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Display Name <span aria-hidden="true" className="text-red-500">*</span>
                </label>
                <input
                  id="create-displayName"
                  name="displayName"
                  type="text"
                  value={form.displayName}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                  placeholder="Jane Doe"
                />
              </div>

              {/* Username */}
              <div>
                <label
                  htmlFor="create-username"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Username <span aria-hidden="true" className="text-red-500">*</span>
                </label>
                <input
                  id="create-username"
                  name="username"
                  type="text"
                  value={form.username}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                  placeholder="janedoe"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="create-password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Password <span aria-hidden="true" className="text-red-500">*</span>
                </label>
                <input
                  id="create-password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                  placeholder="••••••••"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="create-confirmPassword"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Confirm Password <span aria-hidden="true" className="text-red-500">*</span>
                </label>
                <input
                  id="create-confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Error message */}
            {error && (
              <p
                role="alert"
                className="mt-4 text-sm text-red-600 font-medium"
              >
                {error}
              </p>
            )}

            {/* Success message */}
            {success && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 text-sm text-green-600 font-medium"
              >
                {success}
              </p>
            )}

            {/* Submit */}
            <div className="mt-6">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 transition-colors"
              >
                {/* Plus icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Create User
              </button>
            </div>
          </form>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/*  Users List                                                      */}
        {/* ---------------------------------------------------------------- */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            All Users ({totalUsers})
          </h2>

          {/* Desktop table (hidden below md) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 text-sm text-gray-500">
                  <th scope="col" className="px-4 py-3 font-medium">User</th>
                  <th scope="col" className="px-4 py-3 font-medium">Role</th>
                  <th scope="col" className="px-4 py-3 font-medium">Created</th>
                  <th scope="col" className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Hard-coded admin always first */}
                <UserRow
                  user={HARDCODED_ADMIN}
                  onDelete={handleDelete}
                  currentSession={session}
                />
                {users.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onDelete={handleDelete}
                    currentSession={session}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards (visible below md) */}
          <div className="md:hidden space-y-4">
            {/* Hard-coded admin always first */}
            <UserRow
              user={HARDCODED_ADMIN}
              onDelete={handleDelete}
              currentSession={session}
            />
            {users.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                onDelete={handleDelete}
                currentSession={session}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
