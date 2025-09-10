import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function B5_PrivateRouter() {
  // Kiểm tra từ localStorage
  const isAuth = localStorage.getItem("isAuth") === "true";

  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}
