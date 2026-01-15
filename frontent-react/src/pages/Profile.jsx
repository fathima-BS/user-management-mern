import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
import "./Profile.css";
import { useDispatch } from "react-redux";
import { updateUser } from "../features/auth/authSlice";

import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";



function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const dispatch = useDispatch();
  useEffect(() => {
    api.get("/user/profile").then((res) => {
      setUser(res.data);
      setName(res.data.name);
    });
  }, []);

  const submitHandler = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("name", name);
  if (image) formData.append("profileImage", image);

  const res = await api.put("/user/profile", formData);

  dispatch(updateUser(res.data.user));

  toast.success("Profile updated!");
   setTimeout(() => {
      navigate("/home");
    }, 2000);
};


  if (!user) return <div className="profile-loading">Loading...</div>;

  return (
    <div className="profile-container">
      <h2 className="profile-title">Profile</h2>
      {user.profileImage && (
        <img src={`${BACKEND_URL}${user.profileImage}`} alt="Profile" className="profile-image" />
      )}
      <form onSubmit={submitHandler} className="profile-form">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="profile-input"
        />
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="profile-file-input"
        />
        <button type="submit" className="profile-btn">
          Update Profile
        </button>
      </form>
    </div>
  );
}

export default Profile;
