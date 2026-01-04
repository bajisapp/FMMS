import React from "react";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const user = localStorage.getItem("user");
  if (user) {
    return <Navigate to="/dashboard/dashboardhome" replace />;
  }
  return children;
};

export default PublicRoute;