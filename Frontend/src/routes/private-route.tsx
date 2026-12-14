import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth";

export function PrivateRoute() {
  const { session } = useAuth();
  const location = useLocation();

  if (!session) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}