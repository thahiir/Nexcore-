import "./popup.css"
function Popup({ show, message }) {
  return (
    <div className={`popup ${show ? "show" : ""}`}>
      {message}
    </div>
  );
}

export default Popup;