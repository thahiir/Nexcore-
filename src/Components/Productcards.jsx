import React, { useState } from "react";
import "./productcard.css";
import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";

function Productcards() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  

  const products = [
    { id: 1, name: "Wireless Earphone", price: 1049, image: "/wireless.jpeg" },
    { id: 2, name: "Premium Laptop", price: 50099, image: "/lap.png" },
    { id: 3, name: "Smart Watch", price: 199, image: "/smartwatch.png" },
    { id: 4, name: "Gaming Mouse", price: 1089, image: "/mouse.jpg" },
    { id: 5, name: "Mechanical Keyboard", price: 7029, image: "/keyboard.jpg" },
    { id: 6, name: "Head Phone", price: 4099, image: "/headphone.jpg" },
    { id: 7, name: "Speaker", price: 49, image: "/speaker.jpg" },
    { id: 8, name: "Wired Headphone", price: 129, image: "/wired.jpg" }
  ];
  

  return (
    <section className="product-section">
      <h2 className="section-title">Featured Products</h2>

      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}
          >
            <img src={item.image} alt={item.name} onClick={() => navigate(`/product/${item.id}`, { state: item })}/>
            <h3>{item.name}</h3>
            <p className="price">₹{item.price}</p>

            <div className="btn-group">
              <button onClick={() => addToCart(item)}>
                cart
              </button>
              <button>Buy Now</button>
            </div>
          </div>
        ))}
      </div>
       
    </section>
  );
}

export default Productcards;