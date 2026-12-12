import { Link } from "react-router";

function NotFound() {
    const styles = {
        container: {
            maxWidth: "500px",
            margin: "80px auto",
            padding: "40px 30px",
            textAlign: "center",
            fontFamily: "Arial, sans-serif",
            color: "#222",
            border: "1px solid #ddd",
            borderRadius: "12px",
            backgroundColor: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        },
        code: {
            fontSize: "80px",
            fontWeight: "bold",
            color: "#2563eb",
            margin: "0",
            lineHeight: "1",
        },
        heading: {
            fontSize: "26px",
            margin: "15px 0 10px",
        },
        text: {
            color: "#666",
            fontSize: "16px",
            margin: "0 0 30px",
        },
        button: {
            display: "inline-block",
            padding: "14px 28px",
            backgroundColor: "#2563eb",
            color: "#fff",
            borderRadius: "7px",
            fontSize: "16px",
            fontWeight: "bold",
            textDecoration: "none",
        },
    };

    return (
        <div style={styles.container}>
            <p style={styles.code}>404</p>
            <h1 style={styles.heading}>Page not found</h1>
            <p style={styles.text}>
                The page you are looking for doesn't exist or has been moved.
            </p>
            <Link to="/" style={styles.button}>
                Back to home
            </Link>
        </div>
    );
}

export default NotFound;