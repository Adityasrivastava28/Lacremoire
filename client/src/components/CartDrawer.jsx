import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import styles from "./CartDrawer.module.css";

export default function CartDrawer({ isOpen, onClose }) {
  const { items, removeItem, updateQty, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <aside className={styles.panel}>
        <div className={styles.header}>
          <h2 className={styles.title}>Your Selection</h2>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🍰</div>
            <p className={styles.emptyText}>Your cart is beautifully empty.</p>
            <p className={styles.emptySub}>Let's change that.</p>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {items.map((item) => (
                <div key={item._id} className={styles.item}>
                  <span className={styles.emoji}>{item.emoji}</span>
                  <div className={styles.info}>
                    <p className={styles.name}>{item.name}</p>
                    <p className={styles.price}>₹{(item.price * item.qty).toLocaleString()}</p>
                    <div className={styles.qtyRow}>
                      <button onClick={() => updateQty(item._id, item.qty - 1)} disabled={item.qty <= 1}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
                    </div>
                  </div>
                  <button className={styles.remove} onClick={() => removeItem(item._id)}>✕</button>
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <div className={styles.delivery}>
                {totalPrice >= 999
                  ? <span className={styles.freeDelivery}>🎉 Free delivery!</span>
                  : <span className={styles.deliveryNote}>Add ₹{(999 - totalPrice).toLocaleString()} more for free delivery</span>
                }
              </div>
              <div className={styles.total}>
                <span>Total</span>
                <span className={styles.totalAmount}>₹{totalPrice.toLocaleString()}</span>
              </div>
              <button className={styles.checkout} onClick={handleCheckout}>Proceed to Checkout</button>
              <button className={styles.clear} onClick={clearCart}>Clear Cart</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
