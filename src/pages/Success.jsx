import { useLocation, useNavigate, Link } from "react-router";

function Success() {
    const location = useLocation();
    const navigate = useNavigate();

    const orderId = location.state?.orderId;

    const styles = {
        container: {
            maxWidth: "500px",
            margin: "60px auto",
            padding: "40px 30px",
            textAlign: "center",
            fontFamily: "Arial, sans-serif",
            color: "#222",
            border: "1px solid #ddd",
            borderRadius: "12px",
            backgroundColor: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        },
        icon: {
            width: "80px",
            height: "80px",
            lineHeight: "80px",
            margin: "0 auto 20px",
            borderRadius: "50%",
            backgroundColor: "#dcfce7",
            color: "#16a34a",
            fontSize: "40px",
            fontWeight: "bold",
        },
        heading: {
            fontSize: "28px",
            margin: "0 0 10px",
        },
        text: {
            color: "#666",
            fontSize: "16px",
            margin: "0 0 25px",
        },
        orderBox: {
            display: "inline-block",
            padding: "12px 24px",
            backgroundColor: "#fafafa",
            border: "1px dashed #bbb",
            borderRadius: "8px",
            fontSize: "16px",
            marginBottom: "30px",
        },
        orderId: {
            fontWeight: "bold",
            color: "#2563eb",
            fontSize: "18px",
        },
        button: {
            display: "block",
            width: "100%",
            padding: "14px",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "7px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
        },
        link: {
            color: "#2563eb",
            fontWeight: "bold",
            textDecoration: "none",
        },
    };

    // opened directly, no order was placed
    if (!orderId) {
        return (
            <div style={styles.container}>
                <h2 style={styles.heading}>No recent order found</h2>
                <p style={styles.text}>You haven't placed an order yet.</p>
                <Link to="/products" style={styles.link}>
                    Go to products
                </Link>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.icon}>✓</div>
            <h1 style={styles.heading}>Order placed!</h1>
            <p style={styles.text}>Thank you for shopping with Mini Shop.</p>

            <div style={styles.orderBox}>
                Your order id: <span style={styles.orderId}>#{orderId}</span>
            </div>

            <button
                style={styles.button}
                onClick={() => navigate("/products", { replace: true })}
            >
                Continue shopping
            </button>
        </div>
    );
}

export default Success;