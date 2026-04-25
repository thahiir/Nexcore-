import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./checkout.css"
function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state?.product;

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleContinue = () => {
    if (!address.name || !address.phone || !address.city) {
      alert("Fill all details");
      return;
    }

    navigate("/payment", {
      state: { product, address },
    });
  };

  if (!product) return <h2>No product selected</h2>;

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="checkout-grid">

        {/* Address */}
        <div className="address-box">
          <h3>Delivery Address</h3>

          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="phone" placeholder="Phone" onChange={handleChange} />
          <input name="city" placeholder="City" onChange={handleChange} />
          <input name="pincode" placeholder="Pincode" onChange={handleChange} />

          <button onClick={handleContinue}>Continue</button>
        </div>

        {/* Product */}
        <div className="summary-box">
          <h3>Order Summary</h3>

          <img src={product.image} width="120" />
          <p>{product.name}</p>
          <p>₹{product.price}</p>
        </div>

      </div>
    </div>
  );
}

export default Checkout;