import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import CakeCard from "../components/CakeCard";
import CakeSlider from "../components/CakeSlider";
import { useProducts } from "../hooks/useProducts";
import styles from "./HomePage.module.css";

const TESTIMONIALS = [
  { name: "Priya Mehta",      city: "Mumbai", text: "The Midnight Espresso changed my entire understanding of dessert. I've ordered six times.", stars: 5 },
  { name: "James O'Sullivan", city: "Dublin", text: "Lemon Séville is poetry. I don't say this lightly — I'm a chef of 20 years.", stars: 5 },
  { name: "Yuki Tanaka",      city: "Kyoto",  text: "The Matcha Zen is more authentic than anything I've had in Japan. Truly impressive.", stars: 5 },
];

const MARQUEE_ITEMS = [
  { icon: "✦", text: "Handcrafted Daily" },
  { icon: "✦", text: "Free Delivery Over ₹999" },
  { icon: "✦", text: "No Artificial Flavours" },
  { icon: "✦", text: "Same-Day Orders Welcome" },
  { icon: "✦", text: "100% Natural Ingredients" },
];

const STATS = [
  { icon: "✦", num: "48+",        label: "Unique Flavors" },
  { icon: "✦", num: "12K+",       label: "Happy Customers" },
  { icon: "✦", num: "100%",       label: "Natural Ingredients" },
  { icon: "✦", num: "Small Batch", label: "Made With Care" },
];

import cakeImg from "./cake.png";
const HERO_IMAGE = cakeImg;

export default function HomePage() {
  const { products, loading } = useProducts();
  const featuredRef = useRef(null);
  const [imgErr, setImgErr] = useState(false);

  return (
    <main>

      {/* ── HERO ─────────────────────────────── */}
      <section className={styles.hero}>
        {/* Dark background always */}
        <div className={styles.heroBg} />

        {/* RIGHT SIDE — cake image absolutely positioned */}
        <div className={styles.heroImgSide}>
          {!imgErr ? (
            <img
              src={HERO_IMAGE}
              alt="La Crémoire Cheesecake"
              className={styles.heroImg}
              onError={() => setImgErr(true)}
            />
          ) : (
            <div className={styles.heroImgFallback}>🎂</div>
          )}
          {/* fade left edge of image into dark background */}
          <div className={styles.heroImgFade} />
        </div>

        {/* LEFT SIDE — text content */}
        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <div className={styles.heroEyebrow}>
              <span className={styles.eyebrowLine} />
              Crafted With Passion
              <span className={styles.eyebrowLine} />
            </div>

            <h1 className={styles.heroTitle}>
              Every Slice<br />
              <em>Tells a Story</em>
            </h1>

            <p className={styles.heroDesc}>
              Handcrafted in small batches with the finest ingredients
              from around the world. Because you deserve
              more than ordinary.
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
          </div>

          {/* Premium badge — top right */}
          <div className={styles.heroBadge}>
            <svg viewBox="0 0 120 120" className={styles.badgeSvg}>
              <defs>
                <path id="circle-top"    d="M 60,60 m -40,0 a 40,40 0 1,1 80,0" />
                <path id="circle-bottom" d="M 60,60 m -40,0 a 40,40 0 0,0 80,0" />
              </defs>
              <circle cx="60" cy="60" r="54" fill="none" stroke="#C9843A" strokeWidth="1" />
              <circle cx="60" cy="60" r="46" fill="none" stroke="#C9843A" strokeWidth="0.5" opacity="0.5" />
              <text className={styles.badgeTextPath}>
                <textPath href="#circle-top" startOffset="12%">PREMIUM &nbsp;&nbsp; EST. 2020 &nbsp;&nbsp;</textPath>
              </text>
              <text className={styles.badgeTextPath}>
                <textPath href="#circle-bottom" startOffset="14%">QUALITY &nbsp;&nbsp; ARTISAN &nbsp;&nbsp;</textPath>
              </text>
              <text x="60" y="55" textAnchor="middle" className={styles.badgeLC}>LC</text>
            </svg>
          </div>
        </div>

        {/* Stats bar — bottom */}
        <div className={styles.statsBar}>
          {STATS.map((s, i) => (
            <div key={i} className={styles.statItem}>
              <span className={styles.statIcon}>{s.icon}</span>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────── */}
      <div className={styles.marqueeWrap}>
        <div className={styles.marqueeInner}>
          {[...Array(6)].map((_, i) =>
            MARQUEE_ITEMS.map((item, j) => (
              <span key={`${i}-${j}`} className={styles.marqueeItem}>
                <span className={styles.marqueeIcon}>{item.icon}</span>
                {item.text}
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── SLIDER ───────────────────────────── */}
      <CakeSlider />

      {/* ── FEATURED GRID ────────────────────── */}
      <section ref={featuredRef} className={styles.featured} id="cakes">
        <div className="container">
          <p className={styles.sectionLabel}>Browse All</p>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Every <em>Flavour</em></h2>
            <Link to="/menu" className={styles.viewAll}>View all →</Link>
          </div>
          {loading ? (
            <div className={styles.loading}><div className={styles.spinner} /></div>
          ) : (
            <div className={styles.grid}>
              {products.slice(0, 6).map((cake) => (
                <CakeCard key={cake._id} cake={cake} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── STORY ────────────────────────────── */}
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

      {/* ── TESTIMONIALS ─────────────────────── */}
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

      {/* ── CTA ──────────────────────────────── */}
      <section className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>Ready for Your <em>First Slice?</em></h2>
        <p className={styles.ctaSub}>Free delivery within Bhopal · Order by 4PM for same-day delivery</p>
        <Link to="/menu" className={styles.ctaBtn}>Order Now</Link>
      </section>

    </main>
  );
}
