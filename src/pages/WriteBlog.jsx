import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getPosts, addPost, updatePost } from '../utils/storage';
import { getSession, isOwner, isAdmin } from '../utils/auth';

/**
 * WriteBlog — page component for creating a new blog post (/write)
 * or editing an existing one (/edit/:id).
 */
export default function WriteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [existingPost, setExistingPost] = useState(null);

  const isEditMode = Boolean(id);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      navigate('/login');
      return;
    }

    if (isEditMode) {
      const posts = getPosts();
      const post = posts.find((p) => p.id === id);

      if (!post) {
        navigate('/blogs');
        return;
      }

      if (!isOwner(post.authorId) && !isAdmin()) {
        navigate('/blogs');
        return;
      }

      setExistingPost(post);
      setTitle(post.title);
      setContent(post.content);
    }
  }, [id, isEditMode, navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      setError('Title and content are required.');
      return;
    }

    const session = getSession();
    if (!session) {
      navigate('/login');
      return;
    }

    if (isEditMode && existingPost) {
      const updated = { ...existingPost, title: trimmedTitle, content: trimmedContent };
      updatePost(updated);
      navigate(`/blog/${existingPost.id}`);
    } else {
      const newId = crypto.randomUUID();
      const newPost = {
        id: newId,
        title: trimmedTitle,
        content: trimmedContent,
        createdAt: new Date().toISOString(),
        authorId: session.userId,
        authorName: session.displayName,
      };
      addPost(newPost);
      navigate(`/blog/${newId}`);
    }
  }

  function handleCancel() {
    navigate(-1);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Form card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">
              {isEditMode ? 'Edit Post' : 'Write New Post'}
            </h1>

            {/* Error message */}
            {error && (
              <div
                role="alert"
                aria-live="assertive"
                className="mb-4 rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Title input */}
              <div className="mb-5">
                <label
                  htmlFor="post-title"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Title <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="post-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter your post title"
                  aria-required="true"
                  aria-invalid={error && !title.trim() ? 'true' : undefined}
                  className="w-full border border-gray-300 rounded-lg text-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                />
              </div>

              {/* Content textarea */}
              <div className="mb-5">
                <label
                  htmlFor="post-content"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Content <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="post-content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your blog content here..."
                  aria-required="true"
                  aria-invalid={error && !content.trim() ? 'true' : undefined}
                  className="w-full border border-gray-300 rounded-lg min-h-[300px] px-4 py-3 text-gray-900 placeholder-gray-400 resize-y focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors"
                />
                <p className="mt-1 text-sm text-gray-500">
                  {content.length} character{content.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Buttons row */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 transition-colors"
                >
                  {isEditMode ? 'Update' : 'Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
