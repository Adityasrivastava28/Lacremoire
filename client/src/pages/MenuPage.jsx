import { useState } from "react";
import CakeCard from "../components/CakeCard";
import { useProducts } from "../hooks/useProducts";
import styles from "./MenuPage.module.css";

const CATEGORIES = [
  { key: "",          label: "All" },
  { key: "classic",   label: "Classic" },
  { key: "seasonal",  label: "Seasonal" },
  { key: "signature", label: "Signature" },
  { key: "vegan",     label: "Vegan" },
];

export default function MenuPage() {
  const [category, setCategory] = useState("");
  const [search,   setSearch]   = useState("");
  const { products, loading }   = useProducts({ category, search });

  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroBg} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <p className={styles.eyebrow}>Full Collection</p>
          <h1 className={styles.title}>Our Cheesecakes</h1>
          <p className={styles.sub}>Every flavour. Every obsession. Handcrafted fresh daily.</p>
        </div>
      </div>

      <div className="container">
        {/* Filters */}
        <div className={styles.filters}>
          <div className={styles.categories}>
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                className={`${styles.catBtn} ${category === c.key ? styles.active : ""}`}
                onClick={() => setCategory(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <input
            className={styles.search}
            type="text"
            placeholder="Search flavours..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Grid */}
        {loading ? (
          <div className={styles.loading}><div className={styles.spinner} /></div>
        ) : products.length === 0 ? (
          <div className={styles.empty}>
            <span>🍰</span>
            <p>No cheesecakes found. Try a different search.</p>
          </div>
        ) : (
          <>
            <p className={styles.count}>{products.length} cheesecake{products.length !== 1 ? "s" : ""}</p>
            <div className={styles.grid}>
              {products.map((cake) => <CakeCard key={cake._id} cake={cake} />)}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
