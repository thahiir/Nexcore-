import React, { useState } from "react";
import "./shop.css";
import { useCart } from "../CartContext";

const productsData = [
  { id: 1, name: "Earphone", price: 999, category: "Earphone", image: "/wired.jpg" },
  { id: 2, name: "Headphone", price: 1099, category: "Headphone", image: "/headphone.jpg" },
  { id: 3, name: "Smart Watch", price: 1299, category: "Smart Watch", image: "/smartwatch.png" },
  { id: 4, name: "MouseX", price: 4099, category: "Gaming", image: "/mouse.jpg" },
  { id: 5, name: "keyBoard", price: 3099, category: "Gaming", image: "/keyboard.jpg" },
  { id: 6, name: "Speaker", price: 699, category: "Other", image: "/speaker.jpg" },
];

function Shop() {

  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("");


  const categories = ["All", "Earphone", "Headphone", "Smart Watch", "Gaming","Other"];

  let filteredProducts =
    selectedCategory === "All"
      ? productsData
      : productsData.filter(p => p.category === selectedCategory);

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="shop-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h3>Filters</h3>

        <p className="filter-title">Category</p>
        {categories.map(cat => (
          <div key={cat}>
            <input
              type="radio"
              name="category"
              checked={selectedCategory === cat}
              onChange={() => setSelectedCategory(cat)}
            />
            <label>{cat}</label>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="shop-content">

        {/* Sort Bar */}
        <div className="sort-bar">
          <h2>Products</h2>

          <select onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort By</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {filteredProducts.map(item => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h4>{item.name}</h4>
              <p className="price">₹{item.price}</p>

              <button className="add-btn" onClick={()=>addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Shop;