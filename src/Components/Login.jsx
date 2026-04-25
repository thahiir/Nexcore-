import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://nexcoredb.onrender.com/users");
      const users = await res.json();

      const validUser = users.find(
        (user) =>
          user.email === email.trim().toLowerCase() &&
          user.password === password.trim()
      );

      if (!validUser) {
        alert("Invalid credentials");
        return;
      }

      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      alert("Login successful");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <section className="login-page">
      <div className="login-card">
        <h2>Welcome Back 👋</h2>
        <p className="subtitle">Login to continue</p>

        <form className="login-form" onSubmit={handleLogin}>
          
          {/* Email */}
          <div className="input-group">
            <input
              type="email"
              required
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Email</label>
          </div>

          {/* Password */}
          <div className="input-group">
            <input
              type="password"
              required
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label>Password</label>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="switch-auth">
          Don’t have an account?{" "}
          <button onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </div>
      </div>
    </section>
  );
}

export default Login;