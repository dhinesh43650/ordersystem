import { useState } from "react";
import '../index.css'; // Adjust path if CSS is elsewhere

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

export default function Checkout({ cart, clearCart }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const placeOrder = async () => {
    if (!cart.length) {
      setMessage("❌ Cart is empty!");
      return;
    }
    if (!name || !phone) {
      setMessage("❌ Please enter name and phone");
      return;
    }

    const payload = {
      customer_name: name,
      customer_phone: phone,
      items: cart.map((i) => ({ product_id: i.id, quantity: i.quantity })),
    };

    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to place order");

      setMessage("✅ Order placed successfully!");
      clearCart();
      setName("");
      setPhone("");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to place order");
    }
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        className="checkout-input"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        className="checkout-input"
        onChange={(e) => setPhone(e.target.value)}
      />
      <button className="checkout-btn" onClick={placeOrder}>Place Order</button>
      {message && <p className="checkout-message">{message}</p>}
    </div>
  );
}
