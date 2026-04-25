import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Registration() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState("");

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // base64 image
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const cleanedEmail = email.trim().toLowerCase();

    try {
      const res = await fetch(
        `https://nexcoredb.onrender.com/users?email=${cleanedEmail}`
      );
      const existingUsers = await res.json();

      if (existingUsers.length > 0) {
        alert("Email already registered");
        return;
      }

      if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
      }

      const newUser = {
        name,
        email: cleanedEmail,
        phone,
        password,
        avatar: image, // store image
      };

      await fetch("https://nexcoredb.onrender.com/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      alert("Registration successful");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <section className="register-page">
      <div className="register-card">
        <h2>Create Account 🚀</h2>
        <p className="subtitle">Join us today</p>

        {/* Image Upload */}
        <div className="avatar-upload">
          <label htmlFor="fileInput">
            <img
              src={image || "/avatar.png"}
              alt="avatar"
              className="avatar-preview"
            />
          </label>
          <input
            id="fileInput"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            hidden
          />
          <p className="upload-text">Click to upload profile image</p>
        </div>

        <form className="register-form" onSubmit={handleRegister}>
          
          <div className="input-group">
            <input type="text" required placeholder=" " value={name}
              onChange={(e) => setName(e.target.value)} />
            <label>Name</label>
          </div>

          <div className="input-group">
            <input type="email" required placeholder=" " value={email}
              onChange={(e) => setEmail(e.target.value)} />
            <label>Email</label>
          </div>

          <div className="input-group">
            <input type="text" required placeholder=" " value={phone}
              onChange={(e) => setPhone(e.target.value)} />
            <label>Phone</label>
          </div>

          <div className="input-group">
            <input type="password" required placeholder=" " value={password}
              onChange={(e) => setPassword(e.target.value)} />
            <label>Password</label>
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <div className="switch-auth">
          Already have an account?{" "}
          <button onClick={() => navigate("/login")}>
            Login
          </button>
        </div>
      </div>
    </section>
  );
}

export default Registration;