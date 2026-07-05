import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

function AdminRoute({ children }) {
  const [authUser] = useAuth();

  if (!authUser) {
    return <Navigate to="/signup" />;
  }

  if (authUser.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
}

export default AdminRoute;