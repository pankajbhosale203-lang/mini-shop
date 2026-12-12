import React from "react";
import { useNavigate, useParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import products from '../data/products'
import { selectProductsById } from "../features/cart/productsSlice";

function ProductDetails() {
    const { productId } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const product = useSelector((state) => selectProductsById(state, Number(productId)));

    if (!product) {
        return <div>
            <h3>Product not found!</h3>
            <button onClick={() => navigate(-1)}>Back to Market</button>
        </div>
    }

    return (
        <div style={{ maxWidth: "500px", margin: "40px auto", padding: "25px", backgroundColor: "white", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", fontFamily: "Arial, sans-serif", }}>

            <button onClick={() => navigate(-1)} style={{ padding: "10px 18px", backgroundColor: "#374151", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", marginBottom: "20px", }}>Back</button>

            <img src={product.image} alt={product.name} style={{ width: "100%", height: "350px", objectFit: "cover", borderRadius: "10px", marginBottom: "20px", }} />

            <h1 style={{ color: "#1f2937", marginBottom: "10px" }}>{product.name}</h1>
            <p style={{ color: "#6b7280", fontSize: "16px" }}>Category: {product.category}</p>
            <h2 style={{ color: "#2563eb", margin: "15px 0" }}>₹{product.price}</h2>

            <div style={{ borderTop: "1px solid #ddd", paddingTop: "15px" }}>
                <h3>Description</h3>
                <p style={{ color: "#4b5563", lineHeight: "1.6", fontSize: "16px" }}>{product.description}</p>
            </div>

        </div>
    );
}

export default ProductDetails;
