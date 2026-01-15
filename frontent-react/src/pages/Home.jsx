import { useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import './Home.css';
import { BACKEND_URL } from "../config";
function Home() {
  const { user } = useSelector((state) => state.auth);

  if (user?.role === "admin") {
    return <Navigate to="/admin/dashboard" />;
  }

  return (
    <div className="page-container centered">
      {user?.profileImage ? (
        <img src={`${BACKEND_URL}${user.profileImage}`} alt="Profile" className="profile-img" />
      ) : (
        <div className="avatar-placeholder">
          {user?.name?.charAt(0)?.toUpperCase() || "?"}
        </div>
      )}

      <h2 className="mb-4">Welcome, {user?.name} 👋</h2>
      <p className="mb-6">This is your home page.</p>

      <Link to="/profile" className="btn">Go to Profile</Link>
    </div>
  );
}

export default Home;