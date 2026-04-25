import React from 'react'
import './footer.css'
import { useNavigate } from 'react-router-dom'
function Footersection() {
  const navigate = useNavigate();
    const handlelogin = ()=>{
      navigate("/login");}
  return (
    <>
    <footer className="footer">

  <div className="footer-top">

    {/* LEFT — Newsletter */}
    <div className="footer-newsletter">
      <h2>Stay Updated</h2>

      <p>
        Get the latest deals, new arrivals, and exclusive
        offers on premium audio products.
      </p>

      <input
        type="email"
        placeholder="Enter your email"
        className="footer-input"
      />

      <label className="footer-check">
        <input type="checkbox" />
        Subscribe to our newsletter
      </label>

      <button className="footer-btn"  onClick={handlelogin}>Subscribe</button>
    </div>

    {/* RIGHT — Links */}
    <div className="footer-links">

      <div>
        <h4>Company</h4>
        <ul>
          <li>Home</li>
          <li>Shop All</li>
          <li>About</li>
          <li>Contact</li>
          <li>FAQ</li>
        </ul>
      </div>

      <div>
        <h4>Categories</h4>
        <ul>
          <li>Headphones</li>
          <li>Laptop</li>
          <li>Keyboard</li>
          <li>Accessories</li>
        </ul>
      </div>

      <div>
        <h4>Support</h4>
        <ul>
          <li>Terms & Conditions</li>
          <li>Privacy Policy</li>
          <li>Shipping Policy</li>
          <li>Refund Policy</li>
        </ul>
      </div>

    </div>

  </div>

  {/* BOTTOM BAR */}
  <div className="footer-bottom">
    <div className="socials">
      <span>Facebook</span>
      <span>Instagram</span>
      <span>Twitter</span>
      <span>YouTube</span>
    </div>

    <p>© 2026 NexCore. All rights reserved.</p>
  </div>

</footer>

    
    </>
  )
}

export default Footersection