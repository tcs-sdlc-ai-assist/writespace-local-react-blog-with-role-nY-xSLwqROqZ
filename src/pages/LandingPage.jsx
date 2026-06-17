import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import BlogCard from '../components/BlogCard';
import { getPosts } from '../utils/storage';
import { getSession } from '../utils/auth';

/**
 * Feature card data used in the Features section.
 * @type {Array<{icon: JSX.Element, title: string, description: string}>}
 */
const FEATURES = [
  {
    title: 'Write & Share',
    description:
      'Create beautiful blog posts and share your thoughts with the community',
  },
  {
    title: 'Role-Based Access',
    description:
      'Secure admin and user roles with protected routes and permissions',
  },
  {
    title: 'Local Storage',
    description:
      'All your data stays in your browser. No servers, no tracking, complete privacy',
  },
];

/**
 * SVG icon for the Write & Share feature card.
 */
function WriteIcon() {
  return (
    <svg
      className="h-10 w-10 text-violet-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zM19.5 7.125L17.25 4.875M12 20.25H21"
      />
    </svg>
  );
}

/**
 * SVG icon for the Role-Based Access feature card.
 */
function ShieldIcon() {
  return (
    <svg
      className="h-10 w-10 text-violet-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
      />
    </svg>
  );
}

/**
 * SVG icon for the Local Storage feature card.
 */
function StorageIcon() {
  return (
    <svg
      className="h-10 w-10 text-violet-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
      />
    </svg>
  );
}

const FEATURE_ICONS = [WriteIcon, ShieldIcon, StorageIcon];

/**
 * Guest session placeholder used when rendering BlogCard for unauthenticated visitors.
 * Prevents crashes since BlogCard requires a session prop.
 */
const GUEST_SESSION = {
  userId: '',
  username: '',
  displayName: '',
  role: 'user',
};

/**
 * LandingPage — the public home page for WriteSpace (route: /).
 * Displays a hero section, feature cards, latest blog posts, and a footer.
 */
function LandingPage() {
  const session = getSession();
  const navigate = useNavigate();

  const latestPosts = useMemo(() => {
    const allPosts = getPosts();
    return [...allPosts]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);
  }, []);

  /**
   * Handles click on a blog card when the user is not authenticated.
   * Redirects to the login page.
   * @param {React.MouseEvent} e
   */
  const handleUnauthenticatedClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Public Navbar */}
      <PublicNavbar />

      {/* Hero Section */}
      <section className="pt-16">
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-5xl font-bold text-white">WriteSpace</h1>
            <p className="mt-4 text-xl text-white/90">
              Your space to write, share, and discover amazing stories
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {session ? (
                <Link
                  to="/blogs"
                  className="inline-block rounded-lg bg-white px-8 py-3 text-base font-semibold text-violet-600 shadow transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-violet-600"
                >
                  Go to Blogs
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-block rounded-lg bg-white px-8 py-3 text-base font-semibold text-violet-600 shadow transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-violet-600"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/login"
                    className="inline-block rounded-lg border-2 border-white px-8 py-3 text-base font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-violet-600"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-800">
            Why WriteSpace?
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const IconComponent = FEATURE_ICONS[index];
              return (
                <div
                  key={feature.title}
                  className="rounded-lg bg-white p-6 shadow transition-shadow hover:shadow-md"
                >
                  <div className="mb-4">
                    <IconComponent />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="flex-1 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-800">
            Latest Posts
          </h2>

          {latestPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {latestPosts.map((post) =>
                session ? (
                  <BlogCard
                    key={post.id}
                    post={post}
                    session={session}
                  />
                ) : (
                  <div
                    key={post.id}
                    role="button"
                    tabIndex={0}
                    className="cursor-pointer"
                    onClick={handleUnauthenticatedClick}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleUnauthenticatedClick(e);
                      }
                    }}
                    aria-label={`Log in to read ${post.title}`}
                  >
                    <div className="pointer-events-none">
                      <BlogCard post={post} session={GUEST_SESSION} />
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="rounded-lg bg-gray-50 py-12 text-center">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
              <p className="mt-4 text-lg text-gray-500">No posts yet</p>
              <p className="mt-1 text-sm text-gray-400">
                Be the first to share a story!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 px-4 py-8 text-white">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm text-gray-300">
            &copy; 2024 WriteSpace. All rights reserved.
          </p>
          <div className="mt-4 flex items-center justify-center gap-6">
            <a
              href="#"
              className="text-sm text-gray-400 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-gray-800"
            >
              About
            </a>
            <a
              href="#"
              className="text-sm text-gray-400 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-gray-800"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-gray-400 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-gray-800"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
