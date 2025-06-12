import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const user = JSON.parse(sessionStorage.getItem("user"));

  // Redirect to login if no user found
  if (!user) return <Navigate to="/login" />;

  // If allowedRoles is missing or empty, deny access
  if (!Array.isArray(allowedRoles) || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;
