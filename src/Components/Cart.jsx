import { useCart } from "../CartContext";
import "./cart.css"
import { useNavigate } from "react-router-dom";
function Cart() {

  const navigate = useNavigate();

  const handleBuyNow = (item) => {
  navigate("/checkout", {
    state: { product: item }
  });
};
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty
  } = useCart();

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="cart-container">
  <h2 className="cart-title">Your Cart</h2>

  {cart.length === 0 && <p className="empty-cart">Cart is empty</p>}

  <div className="cart-list">
    {cart.map((item) => (
      <div className="cart-item" key={item.id}>
        <div className="item-info">
          <img src={item.image} alt={item.name} />

          <div className="item-info">
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          </div>
        </div>

        <div className="item-controls">
          <button onClick={() => decreaseQty(item.id)}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => increaseQty(item.id)}>+</button>
        </div>
        
        <button className="buynow-btn" onClick={()=> handleBuyNow(item)}>
          Buy Now
        </button>

        <button
          className="remove-btn"
          onClick={() => removeFromCart(item.id)}
        >
          Remove
        </button>
        
      </div>
    ))}
  </div>

  <h2 className="cart-total">Total: ₹{total}</h2>
</div>
  );
}

export default Cart;