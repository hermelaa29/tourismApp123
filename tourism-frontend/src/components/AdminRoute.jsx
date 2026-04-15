import React from "react";
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  // decode token (read data inside it)
  const payload = JSON.parse(atob(token.split(".")[1]));

  // check admin flag
  const isAdmin = payload.isAdmin;

  if (!isAdmin) {
    return <Navigate to="/" />;
  }

  return children;
}

export default AdminRoute;