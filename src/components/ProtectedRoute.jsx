import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { getSession } from '../utils/auth';

/**
 * Route guard component that restricts access based on authentication
 * and an optional required role.
 * @param {object} props
 * @param {React.ReactNode} props.children - Content to render when authorised.
 * @param {string} [props.requiredRole] - If provided, the session role must match.
 * @returns {React.ReactNode}
 */
function ProtectedRoute({ children, requiredRole }) {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && session.role !== requiredRole) {
    return <Navigate to="/blogs" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  requiredRole: PropTypes.string,
};

ProtectedRoute.defaultProps = {
  requiredRole: undefined,
};

export default ProtectedRoute;
