import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.brand}>La <span>Cremoire</span></div>
          <p className={styles.tagline}>
            Handcrafted in small batches with the finest ingredients from around the world.
            Because you deserve more than ordinary.
          </p>
        </div>
        <div>
          <div className={styles.colTitle}>Menu</div>
          <ul className={styles.list}>
            {["New York Classic","Strawberry Cloud","Midnight Espresso","Matcha Zen"].map((n) => (
              <li key={n}><Link to="/menu">{n}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className={styles.colTitle}>Company</div>
          <ul className={styles.list}>
            {["Our Story","Blog","Press","Careers"].map((n) => (
              <li key={n}><a href="#">{n}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className={styles.colTitle}>Contact</div>
          <ul className={styles.list}>
            <li><a href="mailto:hello@ladouceur.in">hello@laCremoire.in</a></li>
            <li><a href="tel:+919876543210">+91 979XXXXXXXX</a></li>
            <li>India, MP, India</li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© 2026 La Douceur · All rights reserved</span>
        <span>Built with MERN Stack ✦ React + Node + MongoDB</span>
      </div>
    </footer>
  );
}
