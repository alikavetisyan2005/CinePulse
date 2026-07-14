import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/store";

type ProtectedRouteProps = {
  role?: "ADMIN" | "USER";
};

export const ProtectedRoute = ({ role }: ProtectedRouteProps) => {
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);

  const isAuth = !!accessToken && !!user;

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  if (role && user?.role !== role) {
    return <Navigate to="/" replace />; // or a 403 page
  }

  return <Outlet />;
};