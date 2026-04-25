import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./payment.css";
import { useCart } from "../CartContext";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { removeFromCart } = useCart();

  const { product, address } = location.state || {};
  const [method, setMethod] = useState("COD");

  const handlePayment = () => {
    // remove item from cart
    if (product?.id) {
      removeFromCart(product.id);
    }

    // navigate after removing
    navigate("/success", {
      state: { product, address, method },
    });
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2>💳 Payment</h2>
        <h3>Select Payment Method</h3>

        <label
          className={`payment-option ${method === "COD" ? "active" : ""}`}
        >
          <input
            type="radio"
            value="COD"
            checked={method === "COD"}
            onChange={(e) => setMethod(e.target.value)}
          />
          Cash on Delivery
        </label>

        <label
          className={`payment-option ${method === "UPI" ? "active" : ""}`}
        >
          <input
            type="radio"
            value="UPI"
            checked={method === "UPI"}
            onChange={(e) => setMethod(e.target.value)}
          />
          UPI
        </label>

        <label
          className={`payment-option ${method === "Card" ? "active" : ""}`}
        >
          <input
            type="radio"
            value="Card"
            checked={method === "Card"}
            onChange={(e) => setMethod(e.target.value)}
          />
          Card
        </label>

        <button className="payment-btn" onClick={handlePayment}>
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Payment;