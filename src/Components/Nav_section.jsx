import React, { useEffect, useState, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navstyle.css";
import { FaSearch } from "react-icons/fa";
import { useCart } from "../CartContext";

function Nav_section() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const inputRef = useRef(null);
  const { cart } = useCart();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // 🔥 Load user & listen for updates
  useEffect(() => {
    const loadUser = () => {
      const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
      setUser(loggedUser);
    };

    loadUser();

    window.addEventListener("userUpdated", loadUser);

    return () => {
      window.removeEventListener("userUpdated", loadUser);
    };
  }, []);

  const handleLogin = () => navigate("/login");
  const handleCart = () => navigate("/cart");
  const handleProfile = () => navigate("/profile");

  return (
    <nav className="navbar fixed-top">
      <div className="nav-container">

        {/* Logo */}
        <div className="logo mb-3">
          <p className="logo-name">
            <span className="highlight">N</span>ex
            <span className="highlight">C</span>ore
          </p>
        </div>

        {/* Links */}
        <ul className={`nav-links ${open ? "active" : ""}`}>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/shop">Shop</NavLink></li>
          <li><NavLink to="/deals">Deals</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>

        {/* Actions */}
        <div className={`nav-actions ${open ? "active" : ""}`}>

          <input
            type="text"
            placeholder="Search products..."
            className="search"
            ref={inputRef}
          />
          <button className="search-btn">
            <FaSearch />
          </button>

          {/* Cart */}
          <div className="cart-wrapper" onClick={handleCart}>
            🛒
            {cart.length > 0 && (
              <span className="cart-count">{cart.length}</span>
            )}
          </div>

          {/* Profile or Login */}
          {user ? (
            <div
              onClick={handleProfile}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer"
              }}
            >
              <img
                src={user.avatar || "/avatar.png"}
                alt="profile"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  objectFit: "cover"
                }}
              />
              <span>Profile</span>
            </div>
          ) : (
            <button className="login-btn" onClick={handleLogin}>
              Login
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Nav_section;