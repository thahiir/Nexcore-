import React, { useEffect, useState } from "react";
import "./deals.css";
import { useCart } from "../CartContext";

const dealsData = [
  {
    id: 1,
    name: "IEM",
    price: 1499,
    originalPrice: 2999,
    image: "/wired.jpg",
  },
  {
    id: 2,
    name: "Headphones",
    price: 799,
    originalPrice: 1099,
    image: "/headphone.jpg",
  },
  {
    id: 3,
    name: "Speaker",
    price: 399,
    originalPrice: 999,
    image: "/speaker.jpg",
  },
];

function Deals() {
  const { addToCart } = useCart();
  const [timeLeft, setTimeLeft] = useState(3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const hrs = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
    const mins = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
    const secs = String(timeLeft % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="deals-container">

      {/* Banner */}
      <div className="banner">
        <h1>🔥 Mega Deals Sale</h1>
        <p>Up to 70% OFF on top products</p>
        <button>Shop Now</button>
      </div>

      {/* Countdown */}
      <div className="countdown">
        ⏳ Offer ends in: <span>{formatTime()}</span>
      </div>

      {/* Deals Grid */}
      <div className="deals-grid">
        {dealsData.map((item) => {
          const discount = Math.round(
            ((item.originalPrice - item.price) / item.originalPrice) * 100
          );

          return (
            <div className="deal-card" key={item.id}>
              <span className="badge">{discount}% OFF</span>

              <img src={item.image} alt={item.name} />

              <h4>{item.name}</h4>

              <p>
                <span className="old">₹{item.originalPrice}</span>
                <span className="new"> ₹{item.price}</span>
              </p>

              <button
                onClick={() => addToCart(item)}
                className="add-btn"
              >
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}

export default Deals;