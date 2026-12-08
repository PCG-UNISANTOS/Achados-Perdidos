import { Navigate } from "react-router-dom";

export default function AdminRoutes({ children }) {
  const token = localStorage.getItem("token");
  const idTipo = localStorage.getItem("idTipo");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (idTipo !== "1") {
    return <Navigate to="/listagem" replace />;
  }

  return children;
}
