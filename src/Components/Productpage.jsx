import "./productpage.css";
import { useLocation } from "react-router-dom";
import { useCart } from "../CartContext";
import ProductCard from "./ProductCard";

function Productpage() {
  const { addToCart } = useCart();
  const location = useLocation();
  const product = location.state;
  
  
  const handleBuyNow = (item) => {
  navigate("/checkout", {
    state: { product: item }
  });
};

  if (!product) {
    return <h2>No product found</h2>;
  }

  const reviews = [
    { id: 1, user: "John", rating: 4, comment: "Good product!" },
    { id: 2, user: "Sara", rating: 5, comment: "Excellent quality!" }
  ];

  const suggested = [
    { id: 1, name: "Smart Watch", price: 199, image: "/smartwatch.png" },
    { id: 2, name: "Headphone", price: 99, image: "/headphone.jpg" },
    { id: 3, name: "Keyboard", price: 129, image: "/keyboard.jpg" },
    { id: 4, name: "Mouse", price: 59, image: "/mouse.jpg" },
    { id: 5, name: "Speaker", price: 49, image: "/speaker.jpg" },
    { id: 6, name: "Earbuds", price: 79, image: "/wireless.jpeg" }
  ];

  return (
    <div className="product-page">

      {/* PRODUCT DETAILS */}
      <div className="product-details">
        <div className="product-images">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">
          <h2>{product.name}</h2>
          <p className="price">₹{product.price}</p>
          <p className="description">
            {product.description || "No description"}
          </p>
          <p className="rating">⭐ {product.rating || 4}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="reviews-section">
        <h3>Customer Reviews</h3>
        {reviews.map((r) => (
          <div className="review-card" key={r.id}>
            <h4>{r.user}</h4>
            <p>⭐ {r.rating}</p>
            <p>{r.comment}</p>
          </div>
        ))}
      </div>

      {/* SUGGESTED PRODUCTS */}
      <div className="suggested-products">
        <h3>You May Also Like</h3>

        <div className="scroll-container">
          {suggested.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>

    </div>
  );
}

export default Productpage;