import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./success.css";

function Success() {
  const location = useLocation();
  const navigate = useNavigate();

  const { product, method } = location.state || {};

  return (
    <div className="success-container">
      <div className="success-card">
        <h1>🎉 Order Placed Successfully!</h1>

        <p>
          Product: <span>{product?.name}</span>
        </p>
        <p>
          Payment Method: <span>{method}</span>
        </p>

        <button
          className="success-btn"
          onClick={() => navigate("/")}
        >
          Go to Home
        </button>
      </div>
    </div>
  );
}

export default Success;