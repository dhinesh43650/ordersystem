import { useEffect, useState } from "react";
import '../index.css'; // CSS file import

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";
const BASE_URL = import.meta.env.VITE_API_URL_BASE || "http://127.0.0.1:8000";

export default function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="product-list-container">
      <h2>Products</h2>
      <div className="product-list">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <h3 className="product-title">{p.name}</h3>
            <img 
              src={`${BASE_URL}/${p.image}`} 
              alt={p.name} 
              className="product-image"
            />
            <p className="product-price">₹{p.price}</p>
            <button className="add-to-cart-btn" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
