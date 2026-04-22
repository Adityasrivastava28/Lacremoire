import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import CartDrawer from "./CartDrawer";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [cartOpen,    setCartOpen]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const { totalItems }                = useCart();
  const { user, logout }              = useAuth();
  const navigate                      = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate("/"); };

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <Link to="/" className={styles.logo}>
          La <span>Cremoire</span>
        </Link>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ""}`}>
          <li><Link to="/menu"    onClick={() => setMenuOpen(false)}>Menu</Link></li>
          <li><Link to="/#story"  onClick={() => setMenuOpen(false)}>Our Story</Link></li>
          <li><Link to="/#reviews" onClick={() => setMenuOpen(false)}>Reviews</Link></li>
          {user?.isAdmin && <li><Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link></li>}
        </ul>

        <div className={styles.actions}>
          {user ? (
            <div className={styles.userMenu}>
              <Link to="/profile" className={styles.userLink}>{user.name.split(" ")[0]}</Link>
              <button className={styles.logoutBtn} onClick={handleLogout}>Sign Out</button>
            </div>
          ) : (
            <Link to="/login" className={styles.loginLink}>Sign In</Link>
          )}
          <button className={styles.cartBtn} onClick={() => setCartOpen(true)}>
            <span>Cart</span>
            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </button>
          <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
