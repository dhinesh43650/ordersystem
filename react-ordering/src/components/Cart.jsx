import React from "react";
import '../index.css'; // CSS path - adjust if your CSS is elsewhere

export default function Cart({ cart, removeFromCart }) {
  const total = cart?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  return (
    <div className="cart">
      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <span>
                  {item.name} × {item.quantity} = ₹{item.price * item.quantity}
                </span>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <strong>Total: ₹{total}</strong>
          </div>
        </>
      )}
    </div>
  );
}
