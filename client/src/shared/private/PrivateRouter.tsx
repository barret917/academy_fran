import { Navigate } from "react-router-dom";
import { useUserStore } from "@/entities/User/model";
import { ReactNode } from "react";

export const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const token = useUserStore((state) => state.accessToken);

  if (token === undefined) {
    return null;
  }

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
