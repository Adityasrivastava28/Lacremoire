import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import styles from "./CheckoutPage.module.css";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ street:"", city:"Indore", state:"Madhya Pradesh", pincode:"", phone:"" });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const delivery = totalPrice >= 999 ? 0 : 49;

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) { navigate("/login"); return; }
    setLoading(true);
    try {
      const { data } = await api.post("/orders", {
        items: items.map(i => ({ product: i._id, name: i.name, emoji: i.emoji, price: i.price, qty: i.qty })),
        shippingAddress: form, paymentMethod,
        itemsPrice: totalPrice, totalPrice: totalPrice + delivery
      });
      clearCart();
      navigate(`/order/${data.order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Order failed. Please try again.");
    } finally { setLoading(false); }
  };

  if (items.length === 0) return (
    <main className={styles.page}><div className={styles.empty}><span>🍰</span><p>Your cart is empty.</p></div></main>
  );

  return (
    <main className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Checkout</h1>
        <div className={styles.layout}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <section className={styles.section}>
              <h2>Delivery Address</h2>
              {error && <div className={styles.error}>{error}</div>}
              {["street","city","state","pincode","phone"].map(f => (
                <div className={styles.field} key={f}>
                  <label>{f.charAt(0).toUpperCase()+f.slice(1)}</label>
                  <input name={f} value={form[f]} onChange={handleChange} required placeholder={f==="phone"?"10-digit mobile number":""} />
                </div>
              ))}
            </section>
            <section className={styles.section}>
              <h2>Payment Method</h2>
              {[["cod","Cash on Delivery"],["upi","UPI"],["card","Credit / Debit Card"]].map(([val,label]) => (
                <label key={val} className={styles.radio}>
                  <input type="radio" name="payment" value={val} checked={paymentMethod===val} onChange={()=>setPaymentMethod(val)} />
                  <span>{label}</span>
                </label>
              ))}
            </section>
            <button className={styles.submit} disabled={loading}>{loading ? "Placing Order…" : "Place Order"}</button>
          </form>

          <aside className={styles.summary}>
            <h2>Order Summary</h2>
            {items.map(i => (
              <div key={i._id} className={styles.summaryItem}>
                <span>{i.emoji} {i.name} × {i.qty}</span>
                <span>₹{(i.price*i.qty).toLocaleString()}</span>
              </div>
            ))}
            <div className={styles.summaryRow}><span>Delivery</span><span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span></div>
            <div className={styles.summaryTotal}><span>Total</span><span>₹{(totalPrice+delivery).toLocaleString()}</span></div>
          </aside>
        </div>
      </div>
    </main>
  );
}
