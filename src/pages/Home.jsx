import React from "react";
import { useNavigate } from "react-router";

function Home() {
    const navigate = useNavigate();

    const styles = {
        hero: {
            minHeight: "100vh",   // was 80vh
            width: "100%",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "40px 20px",
            fontFamily: "Arial, sans-serif",
            color: "#fff",
            background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 60%, #60a5fa 100%)",
        },
        badge: {
            padding: "6px 16px",
            backgroundColor: "rgba(255,255,255,0.2)",
            borderRadius: "20px",
            fontSize: "14px",
            marginBottom: "20px",
        },
        heading: {
            fontSize: "52px",
            margin: "0 0 15px",
            lineHeight: "1.2",
        },
        name: {
            color: "#fde68a",
        },
        subtext: {
            fontSize: "20px",
            maxWidth: "550px",
            margin: "0 0 35px",
            color: "#e0e7ff",
            lineHeight: "1.5",
        },
        button: {
            padding: "16px 40px",
            backgroundColor: "#fff",
            color: "#2563eb",
            border: "none",
            borderRadius: "30px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
        },
        features: {
            display: "flex",
            gap: "30px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: "50px",
            fontSize: "15px",
            color: "#e0e7ff",
        },
    };

    return (
        <body style={{ margin: 0, padding: 0, border: "none" }}>
            <div style={styles.hero}>
                <span style={styles.badge}>New arrivals are here</span>

                <h1 style={styles.heading}>
                    Welcome, <span style={styles.name}>Pankaj!</span>
                </h1>

                <p style={styles.subtext}>
                    Discover great products at the best prices. Add what you love to your
                    cart and check out in seconds.
                </p>

                <button style={styles.button} onClick={() => navigate("/products")}>
                    Shop now →
                </button>

                <div style={styles.features}>
                    <span>🚚 Free shipping</span>
                    <span>🔒 Secure checkout</span>
                    <span>↩️ Easy returns</span>
                </div>
            </div>
        </body>
    );
}

export default Home;