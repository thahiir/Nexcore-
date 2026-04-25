import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";
import "./productcard.css";

function ProductCard({ item }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div
      className="scroll-card"
      onClick={() => navigate(`/product/${item.id}`, { state: item })}
    >
      <img src={item.image} alt={item.name} />
      <p>{item.name}</p>
      <p>₹{item.price}</p>

      <button className="productcard-btn"
        onClick={(e) => {
          e.stopPropagation(); // prevent navigation
          addToCart(item);
        }}
      >
        Add
      </button>
    </div>
  );
}

export default ProductCard;