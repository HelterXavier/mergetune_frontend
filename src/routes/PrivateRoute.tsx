import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

interface PrivateRouteProps {
  children: React.ReactNode;
}

export const PrivateRoute  = ({ children }: PrivateRouteProps) => {
  const { authenticated, loading } = useAuth();

  if (loading) {
      return <p>Carregando...</p>;
    }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};