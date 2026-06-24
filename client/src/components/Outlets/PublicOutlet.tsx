import { Navigate, Outlet, useLocation } from "react-router";
import type { User } from "../../services/AuthService";

interface PublicOutletProps {
  user?: User;
}

export function PublicOutlet({ user }: PublicOutletProps) {
  const location = useLocation();

  if (user) {
    return <Navigate to="/books" state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
