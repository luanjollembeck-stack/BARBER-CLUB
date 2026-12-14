import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/contexts/auth.context";

export default function ClienteRoute() {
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

  if (session.nivel_acesso !== "cliente") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
