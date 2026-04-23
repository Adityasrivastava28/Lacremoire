import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import styles from "./CakeCard.module.css";

export default function CakeCard({ cake }) {
  const { addItem }           = useCart();
  const [added, setAdded]     = useState(false);
  const [imgErr, setImgErr]   = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(cake);
    setAdded(true);
    setTimeout(() => setAdded(false), 1300);
  };

  return (
    <Link to={`/product/${cake.slug}`} className={styles.card}>

      {/* Image */}
      <div className={styles.imgBox}>
        {cake.image && !imgErr ? (
          <img
            src={cake.image}
            alt={cake.name}
            className={styles.img}
            draggable={false}
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className={styles.imgFallback} style={{ background: cake.bgGradient }}>
            <span>{cake.emoji}</span>
          </div>
        )}
        {/* subtle dark vignette at bottom */}
        <div className={styles.imgVignette} />
        {cake.tag && <span className={styles.tag}>{cake.tag}</span>}
      </div>

      {/* Body */}
      <div className={styles.body}>
        <h3 className={styles.name}>{cake.name}</h3>
        <p className={styles.desc}>{cake.description || cake.desc}</p>
        <div className={styles.footer}>
          <span className={styles.price} style={{ color: cake.accentColor || "#C9843A" }}>
            ₹{cake.price.toLocaleString()}
          </span>
          <button
            className={`${styles.addBtn} ${added ? styles.added : ""}`}
            onClick={handleAdd}
            disabled={!cake.inStock}
          >
            {added ? "✓ Added" : cake.inStock ? "Add to Cart" : "Unavailable"}
          </button>
        </div>
      </div>

    </Link>
  );
}
