import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import './Navbar.css'

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token } = useSelector((state) => state.auth);

  const logoutHandler = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h3>User Management</h3>
      </div>

      {!token ? (
        <div className="navbar-links">
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/register" className="nav-link">Register</Link>
        </div>
      ) : user?.role === "user" ? (
        <div className="navbar-links">
          <Link to="/home" className="nav-link">Home</Link>
          <Link to="/profile" className="nav-link">Profile</Link>
          <button onClick={logoutHandler} className="nav-btn-logout">Logout</button>
        </div>
      ) : (
        <div className="navbar-links">
          <Link to="/admin/dashboard" className="nav-link">Admin Dashboard</Link>
          <button onClick={logoutHandler} className="nav-btn-logout">Logout</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;