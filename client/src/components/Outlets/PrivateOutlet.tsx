import { Navigate, Outlet, useLocation } from "react-router";
import type { User } from "../../services/AuthService";

interface PrivateOutletProps {
  user?: User;
}

export function PrivateOutlet({ user }: PrivateOutletProps) {
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
