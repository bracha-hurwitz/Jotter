import { Navigate, Outlet, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user } = useAuth();
  const { username } = useParams();

  if (!user) return <Navigate to="/login" replace />;
  if (username !== user.username) return <Navigate to={`/users/${user.username}`} replace />;
  return <Outlet />;
}
