import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "./AuthPage.module.css";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await register(name, email, password); navigate("/"); } catch {}
  };

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <div className={styles.brand}>La <span>Cremoire</span></div>
        <h1 className={styles.title}>Create Account</h1>
        <p className={styles.sub}>Join the La Cremoire family</p>
        {error && <div className={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}><label>Name</label><input type="text" value={name} onChange={e=>setName(e.target.value)} required placeholder="Your full name" /></div>
          <div className={styles.field}><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com" /></div>
          <div className={styles.field}><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Min 6 characters" /></div>
          <button className={styles.submit} type="submit" disabled={loading}>{loading ? "Creating…" : "Create Account"}</button>
        </form>
        <p className={styles.switch}>Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </main>
  );
}
