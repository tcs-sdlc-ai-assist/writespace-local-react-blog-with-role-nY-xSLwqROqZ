import PropTypes from 'prop-types';
import { getAvatar } from './Avatar';

/**
 * Formats an ISO date string into a human-readable locale date.
 * @param {string} dateStr - ISO 8601 date string.
 * @returns {string} Formatted date string.
 */
function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '—';
  }
}

/** Role → badge style lookup */
const ROLE_BADGE_STYLES = {
  admin: 'bg-violet-100 text-violet-700 px-2 py-1 rounded-full text-xs',
  user: 'bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs',
};

/**
 * UserRow — renders a single user as a table row on desktop (md+) and a card on
 * mobile. Includes avatar, display name, username, role badge, created date, and
 * a delete action.
 *
 * @param {object}   props
 * @param {object}   props.user           - The user object.
 * @param {string}   props.user.id
 * @param {string}   props.user.displayName
 * @param {string}   props.user.username
 * @param {string}   props.user.role
 * @param {string}   props.user.createdAt
 * @param {Function} props.onDelete       - Callback invoked with user.id.
 * @param {object}   props.currentSession - The signed-in session.
 * @param {string}   props.currentSession.userId
 * @param {string}   props.currentSession.username
 * @param {string}   props.currentSession.role
 */
function UserRow({ user, onDelete, currentSession }) {
  const isHardcodedAdmin = user.username === 'admin';
  const isSelf = user.id === currentSession.userId;
  const deleteDisabled = isHardcodedAdmin || isSelf;

  const badgeClass = ROLE_BADGE_STYLES[user.role] || ROLE_BADGE_STYLES.user;

  const handleDelete = () => {
    if (!deleteDisabled) {
      onDelete(user.id);
    }
  };

  /* ------------------------------------------------------------------ */
  /*  Desktop: table row (hidden below md)                               */
  /* ------------------------------------------------------------------ */
  const desktopRow = (
    <tr className="hidden md:table-row border-b border-gray-100 hover:bg-gray-50 transition-colors">
      {/* Avatar + name */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          {getAvatar(user.role)}
          <div className="min-w-0">
            <p className="font-semibold text-gray-800 truncate">{user.displayName}</p>
            <p className="text-sm text-gray-500 truncate">@{user.username}</p>
          </div>
        </div>
      </td>

      {/* Role badge */}
      <td className="px-4 py-3">
        <span className={badgeClass}>{user.role}</span>
      </td>

      {/* Created date */}
      <td className="px-4 py-3 text-sm text-gray-600">
        {formatDate(user.createdAt)}
      </td>

      {/* Delete action */}
      <td className="px-4 py-3 text-right">
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleteDisabled}
          aria-label={`Delete user ${user.displayName}`}
          className={`text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 rounded ${
            deleteDisabled
              ? 'text-gray-300 cursor-not-allowed'
              : 'text-red-600 hover:text-red-800'
          }`}
        >
          {/* Trash icon – inline SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="inline-block w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M8 7V4a1 1 0 011-1h6a1 1 0 011 1v3"
            />
          </svg>
        </button>
      </td>
    </tr>
  );

  /* ------------------------------------------------------------------ */
  /*  Mobile: card layout (visible below md)                             */
  /* ------------------------------------------------------------------ */
  const mobileCard = (
    <div className="md:hidden rounded-xl bg-white shadow-md p-4 flex flex-col gap-3 transition-shadow hover:shadow-lg">
      {/* Top section: avatar + identity */}
      <div className="flex items-center gap-3">
        {getAvatar(user.role)}
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-gray-800 truncate">{user.displayName}</p>
          <p className="text-sm text-gray-500 truncate">@{user.username}</p>
        </div>
        <span className={badgeClass}>{user.role}</span>
      </div>

      {/* Bottom section: date + delete */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{formatDate(user.createdAt)}</span>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleteDisabled}
          aria-label={`Delete user ${user.displayName}`}
          className={`text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 rounded ${
            deleteDisabled
              ? 'text-gray-300 cursor-not-allowed'
              : 'text-red-600 hover:text-red-800'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="inline-block w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M8 7V4a1 1 0 011-1h6a1 1 0 011 1v3"
            />
          </svg>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {desktopRow}
      {mobileCard}
    </>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    displayName: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    createdAt: PropTypes.string,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  currentSession: PropTypes.shape({
    userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    username: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
  }).isRequired,
};

export default UserRow;
