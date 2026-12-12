import React from "react";
import { useNavigate } from 'react-router'
import products from '../data/products'
import { useDispatch } from "react-redux";
import { addItem, removeItem, increaseQuantity, decreaseQuantity, clearCart } from '../features/cart/cartSlice'

function ProductCard({ product }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addItem(product));
  }

  const cardStyle = {
    width: "280px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    cursor: 'pointer'
  };

  const imageStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "8px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "bold",
  };

  return (
    <div style={cardStyle} onClick={() => navigate(`/products/${product.id}`)}>
      <img src={product.image} alt={product.name} style={imageStyle} />
      <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>{product.name}</h3>
      <div style={{ margin: "12px 0" }}>
        <span style={{ fontSize: "22px", fontWeight: "bold" }}>₹{product.price}</span>
      </div>
      <button style={buttonStyle} onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
