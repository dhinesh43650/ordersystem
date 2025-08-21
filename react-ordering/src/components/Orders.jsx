import { useEffect, useState } from "react";
import '../index.css'; // Adjust path if CSS is elsewhere

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/orders`)
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error("Error fetching orders:", err));
  }, []);

  return (
    <div className="orders">
      <h2>Previous Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <h3>Order #{order.id}</h3>
            <p><strong>Name:</strong> {order.customer_name}</p>
            <p><strong>Phone:</strong> {order.customer_phone}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Total:</strong> ₹{order.total_amount}</p>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.product.name} × {item.quantity} = ₹{item.total_price}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}
