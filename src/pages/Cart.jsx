import { useDispatch, useSelector } from "react-redux";
import { removeItem, clearCart, selectCartItems, selectCartCount, selectCartTotal, } from "../features/cart/cartSlice";
import { useNavigate } from "react-router";

function Cart() {

  const count = useSelector(selectCartCount);
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCheckout = () => {
    const orderId = Math.floor(Math.random() * 1000000);
    dispatch(clearCart());
    navigate("/success", { replace: true, state: { orderId } });
  };

  const styles = {
    container: {
      maxWidth: "1100px",
      margin: "40px auto",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      color: "#222",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    heading: {
      fontSize: "30px",
      marginBottom: "30px",
    },
    layout: {
      display: "flex",
      flexDirection: "column",
      gap: "25px",
      alignItems: "center",
      width: "100%",
    },
    cartSection: {
      width: "100%",
    },
    item: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      marginBottom: "15px",
      backgroundColor: "#fff",
      flexWrap: "wrap",
    },
    image: {
      width: "100px",
      height: "100px",
      objectFit: "cover",
      borderRadius: "8px",
    },
    details: {
      flex: "1",
      minWidth: "120px",
    },
    name: {
      fontSize: "18px",
      margin: "0 0 8px",
    },
    category: {
      color: "#777",
      fontSize: "14px",
    },
    price: {
      fontWeight: "bold",
      fontSize: "17px",
    },
    quantity: {
      padding: "8px 14px",
      border: "1px solid #ccc",
      borderRadius: "5px",
    },
    summary: {
      width: "100%",
      maxWidth: "450px",
      boxSizing: "border-box",
      padding: "25px",
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      backgroundColor: "#fafafa",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      alignSelf: "flex-end",
    },
    summaryRow: {
      display: "flex",
      justifyContent: "space-between",
      margin: "18px 0",
      color: "#555",
    },
    checkoutBtn: {
      width: "100%",
      padding: "14px",
      backgroundColor: "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: "7px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "15px",
    },
    removeBtn: {
      color: "#dc2626",
      fontSize: "13px",
      border: "none",
      background: "none",
      cursor: "pointer",
    },
    backBtn: {
      padding: "10px 18px",
      color: "#2563eb",
      backgroundColor: "#eff6ff",
      border: "1px solid #bfdbfe",
      borderRadius: "7px",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      marginTop: "5px",
    },
  };

  return (

    <div style={styles.container}>
      <h1 style={styles.heading}>Shopping Cart</h1>

      <div style={styles.layout}>
        <div style={styles.cartSection}>
          {
            items.map((item) => (
              <div key={item.id} style={styles.item}>

                <img src={item.image} alt={item.name} style={styles.image} />
                <div style={styles.details}>
                  <h3 style={styles.name}>{item.name}</h3>
                  <p style={styles.category}>{item.category}</p>
                  <p style={styles.price}>₹{item.price}</p>
                  <button style={styles.removeBtn} onClick={() => dispatch(removeItem(item.id))}>Remove</button>
                </div>
                <div style={styles.quantity}>Qty: {item.quantity}</div>
              </div>
            ))
          }
        </div>

        <div style={styles.summary}>
          <h2 style={{ marginTop: 0 }}>Order Summary</h2>
          <div style={styles.summaryRow}>
            <span>Subtotal</span>
            <span>₹{total}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping</span>
            <span style={{ color: "green" }}>Free</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Tax</span>
            <span>₹0</span>
          </div>
          <hr style={{ border: "0", borderTop: "1px solid #ddd" }} />
          <div style={{ ...styles.summaryRow, fontWeight: "bold", fontSize: "19px", color: "#222", }}>
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <button style={styles.checkoutBtn} onClick={handleCheckout}>Proceed to Checkout</button>
          <p style={{ textAlign: "center", fontSize: "12px", color: "#777", marginTop: "15px", }}>Secure checkout · Easy returns</p>
        </div>
        <button onClick={() => navigate('/products')} style={styles.backBtn}>Back to Shopping</button>
      </div>
    </div>
  );
}

export default Cart;
