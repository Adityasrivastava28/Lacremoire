
import { useRef } from "react";
import { Link } from "react-router-dom";
import CakeCard from "../components/CakeCard";
import CakeSlider from "../components/CakeSlider";
import { useProducts } from "../hooks/useProducts";
import styles from "./HomePage.module.css";

const TESTIMONIALS = [
  { name: "Priya Mehta",      city: "Mumbai", text: "The Midnight Espresso changed my entire understanding of dessert. I've ordered six times.", stars: 5 },
  { name: "James O'Sullivan", city: "Dublin", text: "Lemon Séville is poetry. I don't say this lightly — I'm a chef of 20 years.",               stars: 5 },
  { name: "Yuki Tanaka",      city: "Kyoto",  text: "The Matcha Zen is more authentic than anything I've had in Japan. Truly impressive.",        stars: 5 },
];

const MARQUEE_ITEMS = ["Handcrafted Daily", "Free Delivery Over ₹999", "No Artificial Flavours", "Same-Day Orders Welcome", "Small Batch Baking", "100% Natural Ingredients"];

export default function HomePage() {
  const { products, loading } = useProducts();
  const featuredRef           = useRef(null);

  return (
    <main>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroGrain} />
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroLeft}>
            <p className={styles.eyebrow}>Artisan Cheesecakes — Est. 2014</p>
            <h1 className={styles.heroTitle}>
              Every Slice<br />
              <em>Tells a Story</em>
            </h1>
            <p className={styles.heroDesc}>
              Handcrafted in small batches with the finest ingredients from around the world.
              Because you deserve more than ordinary.
            </p>
            <div className={styles.heroCta}>
              <button
                className={styles.btnPrimary}
                onClick={() => featuredRef.current?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Menu
              </button>
              <Link to="/menu" className={styles.btnOutline}>Full Collection</Link>
            </div>
            <div className={styles.stats}>
              {[["48+","Unique flavors"],["12K","Happy customers"],["100%","Natural ingredients"]].map(([n,l]) => (
                <div key={l}>
                  <div className={styles.statNum}>{n}</div>
                  <div className={styles.statLabel}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.plate}>
              <div className={styles.plateInner} />
              <span className={styles.plateEmoji}>🎂</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className={styles.marqueeWrap}>
        <div className={styles.marqueeInner}>
          {[...Array(4)].map((_, i) =>
            MARQUEE_ITEMS.map((item) => (
              <span key={`${i}-${item}`} className={styles.marqueeItem}>
                {item} <span className={styles.marqueeDiv}>✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── SMOOTH DRAG SLIDER ── */}
      <CakeSlider />

      {/* FEATURED GRID */}
      <section ref={featuredRef} className={styles.featured} id="cakes">
        <div className="container">
          <p className={styles.sectionLabel}>Browse All</p>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Every <em>Flavour</em></h2>
            <Link to="/menu" className={styles.viewAll}>View all →</Link>
          </div>
          {loading ? (
            <div className={styles.loading}>
              <div className={styles.spinner} />
            </div>
          ) : (
            <div className={styles.grid}>
              {products.slice(0, 6).map((cake) => (
                <CakeCard key={cake._id} cake={cake} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* STORY */}
      <section className={styles.story} id="story">
        <div className={styles.storyInner}>
          <div className={styles.storyVisual}>
            {["🧀","🍰","🫐","🍯"].map((e, i) => (
              <div key={i} className={`${styles.storyBlock} ${styles[`block${i}`]}`}>{e}</div>
            ))}
          </div>
          <div className={styles.storyText}>
            <p className={styles.sectionLabel} style={{ color: "#C9843A" }}>The La Crémoire Story</p>
            <h2 className={styles.storyTitle}>Born from a Single Imperfect Bite</h2>
            <p>In 2014, our founder Maya returned from New York with a near-religious experience — a cheesecake so transcendent it ruined every other dessert. She spent two years perfecting a recipe that could match that memory.</p>
            <p>Today, we bake in small batches in our Bhopal kitchen, sourcing cream cheese from Rajasthan, vanilla from Madagascar, and lemons from sun-drenched groves in Kodagu.</p>
            <p>We believe dessert is never incidental — it is the punctuation mark of a great meal, the reward at the end of a hard day, the centrepiece of every celebration.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className={styles.reviews} id="reviews">
        <div className="container">
          <p className={styles.sectionLabel}>What People Say</p>
          <h2 className={styles.sectionTitle}>Words That Mean <em>Everything</em></h2>
          <div className={styles.testiGrid}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className={styles.testiCard}>
                <div className={styles.stars}>{"★".repeat(t.stars)}</div>
                <p className={styles.testiText}>"{t.text}"</p>
                <div className={styles.testiAuthor}>{t.name}</div>
                <div className={styles.testiCity}>{t.city}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>Ready for Your <em>First Slice?</em></h2>
        <p className={styles.ctaSub}>Free delivery within Bhopal · Order by 4PM for same-day delivery</p>
        <Link to="/menu" className={styles.ctaBtn}>Order Now</Link>
      </section>
    </main>
  );
}
