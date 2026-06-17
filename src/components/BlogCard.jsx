import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getAvatar } from './Avatar';

/**
 * Formats an ISO date string into a human-readable format.
 * @param {string} dateStr - ISO 8601 date string.
 * @returns {string} Formatted date (e.g. "Jun 17, 2026").
 */
function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Returns a truncated excerpt of the content (first 150 characters).
 * @param {string} content - Full post content.
 * @returns {string} Truncated excerpt with '...' appended if longer than 150 chars.
 */
function getExcerpt(content) {
  if (!content) return '';
  if (content.length > 150) {
    return content.slice(0, 150) + '...';
  }
  return content;
}

/**
 * BlogCard — displays a single blog post summary as a card.
 *
 * @param {object} props
 * @param {object} props.post - The blog post object.
 * @param {string|number} props.post.id - Unique post identifier.
 * @param {string} props.post.title - Post title.
 * @param {string} props.post.content - Full post content.
 * @param {string} props.post.createdAt - ISO date string.
 * @param {string|number} props.post.authorId - Author's user ID.
 * @param {string} props.post.authorName - Author's display name.
 * @param {object} props.session - Current user session.
 * @param {string|number} props.session.userId - Current user's ID.
 * @param {string} props.session.username - Current user's username.
 * @param {string} props.session.displayName - Current user's display name.
 * @param {string} props.session.role - Current user's role ('admin' | 'user').
 */
function BlogCard({ post, session }) {
  const canEdit =
    session.role === 'admin' || session.userId === post.authorId;

  const avatarRole = post.authorName === 'Admin' ? 'admin' : 'user';

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition-shadow border-l-4 border-violet-500 p-6">
      {/* Title */}
      <div className="flex items-start justify-between gap-3">
        <Link
          to={`/blog/${post.id}`}
          className="text-xl font-bold text-gray-800 truncate hover:text-violet-600 transition-colors"
        >
          {post.title}
        </Link>

        {canEdit && (
          <Link
            to={`/edit/${post.id}`}
            className="shrink-0 text-gray-400 hover:text-violet-600 transition-colors"
            aria-label={`Edit ${post.title}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </Link>
        )}
      </div>

      {/* Content excerpt */}
      <p className="mt-3 text-gray-600 leading-relaxed">
        {getExcerpt(post.content)}
      </p>

      {/* Bottom row: avatar + author name + date */}
      <div className="mt-4 flex items-center gap-3">
        {getAvatar(avatarRole)}
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-700 truncate">
            {post.authorName}
          </p>
          <p className="text-xs text-gray-400">
            {formatDate(post.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    authorId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
    authorName: PropTypes.string.isRequired,
  }).isRequired,
  session: PropTypes.shape({
    userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
    username: PropTypes.string.isRequired,
    displayName: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
  }).isRequired,
};

export default BlogCard;
