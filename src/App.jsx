import Home from "./Components/Home";
import Login from "./Components/Login";
import { Routes, Route } from "react-router-dom";
import Registration from "./Components/Registration";
import Cart from "./Components/Cart";
import Profile from "./Components/Profile";
import ProtectedRoute from "./ProtectedRoute";
import "./App.css"
import { useCart } from "./CartContext";
import Popup from "./Components/Popup";
import Shop from "./Components/Shop";
import Contact from "./Components/Contact";
import Deals from "./Components/Deals";
import Checkout from "./Components/Checkout";
import Payment from "./Components/Payment";
import Success from "./Components/Sucess";
import Productcards from "./Components/Productcards";
import Productpage from "./Components/Productpage"

function App() {
  const { showPopup, popupMsg } = useCart();
  
  return (
    <>
    <Popup show={showPopup} message={popupMsg} />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Registration/>}/>
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>}/>
      <Route path="/shop" element={<Shop/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/deals" element={<Deals/>}/>
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/success" element={<Success />} />
      <Route path="/cart"element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
      <Route path="/product/:id" element={<Productpage />} />
      
    </Routes>
     

    </>
  );
}

export default App;
