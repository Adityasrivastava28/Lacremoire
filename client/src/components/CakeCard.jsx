import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import styles from "./CakeCard.module.css";

export default function CakeCard({ cake }) {
  const { addItem }       = useCart();
  const [added, setAdded] = useState(false);
  const [hover, setHover] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(cake);
    setAdded(true);
    setTimeout(() => setAdded(false), 1300);
  };

  return (
    <Link
      to={`/product/${cake.slug}`}
      className={styles.card}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className={styles.imgWrap} style={{ background: cake.bgGradient }}>
        <span
          className={styles.emoji}
          style={{ transform: hover ? "scale(1.14) rotate(-5deg)" : "scale(1)" }}
        >
          {cake.emoji}
        </span>
        {cake.tag && <span className={styles.tag}>{cake.tag}</span>}
        {!cake.inStock && <span className={styles.soldOut}>Sold Out</span>}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{cake.name}</h3>
        <p className={styles.desc}>{cake.desc || cake.description}</p>
        <div className={styles.footer}>
          <span className={styles.price}>₹{cake.price.toLocaleString()}</span>
          <button
            className={`${styles.addBtn} ${added ? styles.added : ""}`}
            onClick={handleAdd}
            disabled={!cake.inStock}
          >
            {added ? "✓ Added!" : cake.inStock ? "Add to Cart" : "Unavailable"}
          </button>
        </div>
      </div>
    </Link>
  );
}
