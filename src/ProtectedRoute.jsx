import { Navigate } from "react-router-dom";

// Wrap any route that should only be visible to a logged-in user.
// If there's no token in localStorage, bounce back to the login page.
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
