import { Navigate } from "react-router-dom";
import { JSX } from "react";


export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}
