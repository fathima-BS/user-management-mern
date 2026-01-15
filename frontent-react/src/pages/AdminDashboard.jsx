import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Fetch Users
  const fetchUsers = async (query = "") => {
    setLoading(true);
    try {
      const res = await api.get(`/admin/users?search=${query}`);
      setUsers(res.data);
    } catch (error) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Open Add Modal
  const openAddModal = () => {
    setEditUser(null);
    setName("");
    setEmail("");
    setPassword("");
    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (user) => {
    setEditUser(user);
    setName(user.name);
    setEmail(user.email);
    setPassword("");
    setShowModal(true);
  };

  // Close Modal
  const closeModal = () => {
    setShowModal(false);
    setEditUser(null);
    setName("");
    setEmail("");
    setPassword("");
  };

  // Submit (Add / Edit)
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      if (editUser) {
        await api.put(`/admin/user/${editUser._id}`, { name, email });
        toast.success("User updated!");
      } else {
        await api.post("/auth/register", { name, email, password });
        toast.success("User created!");
      }
      closeModal();
      fetchUsers(search);
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  // Delete User
  const deleteUser = async (id) => {
    if (window.confirm("Delete user?")) {
      try {
        await api.delete(`/admin/user/${id}`);
        toast.success("User deleted!");
        fetchUsers(search);
      } catch (error) {
        toast.error("Failed to delete user");
      }
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-dashboard-header">
        <h2 className="admin-dashboard-title">Admin Dashboard</h2>
        <button className="admin-add-btn" onClick={openAddModal}>
          + Add User
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          fetchUsers(e.target.value);
        }}
        className="admin-search-input"
      />

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <button
                    className="admin-table-btn"
                    onClick={() => openEditModal(user)}
                  >
                    Edit
                  </button>
                  <button
                    className="admin-table-btn-delete"
                    onClick={() => deleteUser(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">
              {editUser ? "Edit User" : "Add User"}
            </h3>
            <form onSubmit={submitHandler} className="modal-form">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="modal-input"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="modal-input"
                required
              />
              {!editUser && (
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="modal-input"
                  required
                />
              )}
              <div className="modal-footer">
                <button
                  type="button"
                  className="modal-btn-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="modal-btn-primary">
                  {editUser ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
