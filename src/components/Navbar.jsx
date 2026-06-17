import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSession, isAdmin } from '../utils/auth';
import { clearSession } from '../utils/storage';
import { getAvatar } from './Avatar';

/**
 * Authenticated navigation bar rendered on all protected pages.
 * Fixed at the top with a responsive mobile hamburger menu.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const session = getSession();
  const admin = isAdmin();

  function handleLogout() {
    clearSession();
    navigate('/');
  }

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-10 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Brand */}
          <div className="flex-shrink-0">
            <Link to="/blogs" className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              WriteSpace
            </Link>
          </div>

          {/* Center: Desktop nav links */}
          <div className="hidden md:flex md:items-center md:gap-6">
            <Link
              to="/blogs"
              className="text-sm font-medium text-gray-700 hover:text-violet-600 transition-colors"
            >
              Blogs
            </Link>
            <Link
              to="/write"
              className="text-sm font-medium text-gray-700 hover:text-violet-600 transition-colors"
            >
              Write
            </Link>
            {admin && (
              <Link
                to="/admin"
                className="text-sm font-medium text-gray-700 hover:text-violet-600 transition-colors"
              >
                Dashboard
              </Link>
            )}
            {admin && (
              <Link
                to="/users"
                className="text-sm font-medium text-gray-700 hover:text-violet-600 transition-colors"
              >
                Users
              </Link>
            )}
          </div>

          {/* Right: User info (desktop) */}
          <div className="hidden md:flex md:items-center md:gap-3">
            {session && (
              <>
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-gray-800">
                  {session.displayName}
                </span>
              </>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 rounded"
            >
              Logout
            </button>
          </div>

          {/* Mobile: Hamburger button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center rounded p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-colors"
            >
              {menuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile: Collapsible menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="space-y-1 px-4 pb-4 pt-2">
            <Link
              to="/blogs"
              onClick={() => setMenuOpen(false)}
              className="block rounded px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-violet-600 transition-colors"
            >
              Blogs
            </Link>
            <Link
              to="/write"
              onClick={() => setMenuOpen(false)}
              className="block rounded px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-violet-600 transition-colors"
            >
              Write
            </Link>
            {admin && (
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="block rounded px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-violet-600 transition-colors"
              >
                Dashboard
              </Link>
            )}
            {admin && (
              <Link
                to="/users"
                onClick={() => setMenuOpen(false)}
                className="block rounded px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-violet-600 transition-colors"
              >
                Users
              </Link>
            )}
          </div>

          {/* Mobile: User info + Logout */}
          <div className="border-t border-gray-100 px-4 pb-4 pt-3">
            {session && (
              <div className="flex items-center gap-3 mb-3">
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-gray-800">
                  {session.displayName}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="w-full rounded px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-800 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
