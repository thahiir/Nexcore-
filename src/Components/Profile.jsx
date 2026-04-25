import React, { useState, useEffect } from "react";
import "./profile.css";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
  });

  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const loadUser = () => {
      const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

      if (!loggedUser) {
        navigate("/login");
        return;
      }

      setUser(loggedUser);

      // Fetch latest user from server
      fetch(`https://nexcoredb.onrender.com/users/${loggedUser.id}`)
        .then((res) => res.json())
        .then((data) => setUser(data))
        .catch((err) => console.error(err));
    };

    loadUser();

    // Listen for updates
    window.addEventListener("userUpdated", loadUser);

    return () => {
      window.removeEventListener("userUpdated", loadUser);
    };
  }, [navigate]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Image Upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    try {
      const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

      const res = await fetch(
        `https://nexcoredb.onrender.com/users/${loggedUser.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(user),
        }
      );

      const updatedUser = await res.json();

      // Update localStorage
      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

      // 🔥 Notify Navbar
      window.dispatchEvent(new Event("userUpdated"));

      alert("Profile updated successfully");
      setEditMode(false);
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");

    // 🔥 Notify Navbar
    window.dispatchEvent(new Event("userUpdated"));

    navigate("/login");
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2 className="title">My Profile</h2>

        {/* Avatar */}
        <div className="profile-avatar">
          <label htmlFor="avatarInput">
            <img
              src={user.avatar || "/avatar.png"}
              alt="avatar"
            />
          </label>

          {editMode && (
            <input
              type="file"
              id="avatarInput"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />
          )}
        </div>

        {editMode ? (
          <div className="form">
            <input
              name="name"
              value={user.name}
              onChange={handleChange}
              placeholder="Name"
            />
            <input
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <input
              name="phone"
              value={user.phone}
              onChange={handleChange}
              placeholder="Phone"
            />

            <button className="btn-save" onClick={handleSave}>
              Save
            </button>
          </div>
        ) : (
          <div className="info">
            <p><span>Name:</span> {user.name}</p>
            <p><span>Email:</span> {user.email}</p>
            <p><span>Phone:</span> {user.phone}</p>

            <button
              className="btn-edit"
              onClick={() => setEditMode(true)}
            >
              Edit
            </button>
          </div>
        )}

        <button
          className="btn-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;