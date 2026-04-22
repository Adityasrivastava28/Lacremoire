import { useState, useEffect } from "react";
import api from "../utils/api";

// Fallback data when backend isn't running
const FALLBACK = [
  { _id: "1", name: "New York Classic",   slug: "new-york-classic",   price: 3040, tag: "Bestseller",  emoji: "🏙️", description: "Velvet-smooth cream cheese on a buttery graham crust. The original. The irreplaceable.",           bgGradient: "linear-gradient(135deg,#fdf6ec,#f5deb3)", accentColor: "#C9843A", category: "classic",   inStock: true },
  { _id: "2", name: "Strawberry Cloud",   slug: "strawberry-cloud",   price: 3360, tag: "Seasonal",    emoji: "🍓", description: "Fresh strawberry coulis folded into airy cream. Summer in every single bite.",                  bgGradient: "linear-gradient(135deg,#fff0f3,#fadadd)", accentColor: "#C0395A", category: "seasonal",  inStock: true },
  { _id: "3", name: "Midnight Espresso",  slug: "midnight-espresso",  price: 3600, tag: "Dark & Bold", emoji: "☕", description: "Dark roast espresso and bittersweet chocolate. For those who take their indulgence seriously.", bgGradient: "linear-gradient(135deg,#2c1a0e,#4a2c12)", accentColor: "#D4A96A", category: "signature", inStock: true },
  { _id: "4", name: "Lemon Séville",      slug: "lemon-seville",      price: 3200, tag: "Citrus",      emoji: "🍋", description: "Bright lemon curd crowns a citrus-kissed base. Tart. Radiant. Alive.",                         bgGradient: "linear-gradient(135deg,#fffde7,#fffacd)", accentColor: "#E2A800", category: "classic",   inStock: true },
  { _id: "5", name: "Matcha Zen",         slug: "matcha-zen",         price: 3520, tag: "Japanese",    emoji: "🍵", description: "Ceremonial grade matcha whisked into silken cream. Calm, complex, unforgettable.",              bgGradient: "linear-gradient(135deg,#eaf5ec,#c8e6c9)", accentColor: "#2D6A4F", category: "signature", inStock: true },
  { _id: "6", name: "Caramel Noir",       slug: "caramel-noir",       price: 3680, tag: "Signature",   emoji: "🍮", description: "Burnt caramel ribbons through vanilla cream on a dark cocoa base. Pure theater.",               bgGradient: "linear-gradient(135deg,#3d2b1f,#5c3d2e)", accentColor: "#F4A261", category: "signature", inStock: true },
];

export const useProducts = (params = {}) => {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/products", { params });
        setProducts(data.products);
      } catch {
        setProducts(FALLBACK);
        setError(null); // silently use fallback
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [params.category, params.search]);

  return { products, loading, error };
};

export const useProduct = (slug) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!slug) return;
    const fetch = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/slug/${slug}`);
        setProduct(data.product);
      } catch (err) {
        const fallback = FALLBACK.find((p) => p.slug === slug);
        if (fallback) setProduct(fallback);
        else setError("Product not found");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [slug]);

  return { product, loading, error };
};
