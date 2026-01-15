import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const { user, token } = useSelector((state) => state.auth);

  if (!token) return <Navigate to="/admin/login" />;
  if (user?.role !== "admin") return <Navigate to="/home" />;

  return children;
};

export default AdminRoute;
