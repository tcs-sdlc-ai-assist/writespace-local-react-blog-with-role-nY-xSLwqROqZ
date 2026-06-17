/**
 * Returns an avatar JSX element based on the user role.
 * @param {string} role - The role of the user ('admin' | 'user').
 * @returns {JSX.Element} A styled avatar div with an emoji.
 */
export function getAvatar(role) {
  if (role === 'admin') {
    return (
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-violet-100 text-violet-600 text-lg">
        👑
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 text-lg">
      📖
    </div>
  );
}
