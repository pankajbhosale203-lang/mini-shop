import React from 'react'
import ProductCard from './ProductCard'
import { useNavigate } from 'react-router'
import { useSelector } from 'react-redux'
import { selectAllProducts } from '../features/cart/productsSlice'

function ProductList() {
    const navigate = useNavigate()
    const products = useSelector(selectAllProducts);
    return (
        <>
            <h1 style={{ display: 'flex', justifyContent: 'center' }}>MarketPlace</h1>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
                {
                    products.map((product) => (
                        < ProductCard key={product.id} product={product} />
                    ))
                }
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "50px" }}>
                <button onClick={() => navigate('/')} style={{ padding: "10px 20px", backgroundColor: "#374151", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "15px", fontWeight: "bold" }}>
                    Back To Home
                </button>
                <button onClick={() => navigate('/cart')} style={{ padding: "10px 20px", backgroundColor: "#f34a45", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "15px", fontWeight: "bold" }}>
                    Go to Cart
                </button>
            </div>
        </>
    )
}

export default ProductList