import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CartDropdown.css"; // Import the new CSS

export default function CartDropdown() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const loadCartItems = () => {
    const stored = localStorage.getItem("cartItems");
    if (stored) {
      try {
        setCartItems(JSON.parse(stored));
      } catch {
        localStorage.removeItem("cartItems");
        setCartItems([]);
      }
    } else {
      setCartItems([]);
    }
  };

  useEffect(() => {
    loadCartItems();
    const handleStorage = (e) => {
      if (e.key === "cartItems") loadCartItems();
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const handleProceedToCart = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
    } else {
      navigate("/order-review", { state: { cartItems } });
    }
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-dropdown shadow">
      {/* Header */}
      <div className="cart-dropdown-header">
        🛒 My Cart <span className="item-count">({cartItems.length})</span>
      </div>

      {/* Body */}
      <div className="cart-dropdown-body">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <i className="bi bi-cart-x" style={{ fontSize: "1.8rem" }}></i>
            <p>Your cart is empty</p>
          </div>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-item-img" />
              <div className="cart-item-info">
                <div className="cart-item-title">
                  {item.title.length > 25
                    ? item.title.substring(0, 25) + "..."
                    : item.title}
                </div>
                <div className="cart-item-price">
                  ₹{item.price.toFixed(2)} × {item.quantity}
                </div>
              </div>
              <button
                className="remove-btn"
                title="Remove item"
                onClick={() => handleRemove(item.id)}
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {cartItems.length > 0 && (
        <div className="cart-dropdown-footer">
          <div className="cart-total">
            <span>Total</span>
            <strong>₹{totalAmount.toFixed(2)}</strong>
          </div>
          <button className="btn btn-primary w-100 proceed-btn" onClick={handleProceedToCart}>
            Proceed to Cart
          </button>
        </div>
      )}
    </div>
  );
}
