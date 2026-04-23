import { useState, useEffect } from "react";
import api from "../utils/api";

const FALLBACK = [
  {
    _id: "1",
    name: "New York Classic",
    slug: "new-york-classic",
    price: 3040,
    tag: "Bestseller",
    emoji: "🏙️",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=85",
    description: "Velvet-smooth cream cheese on a buttery graham crust. The original. The irreplaceable.",
    bgGradient: "linear-gradient(160deg, #fdf6ec 0%, #f0d5a0 100%)",
    accentColor: "#C9843A",
    category: "classic",
    inStock: true,
  },
  {
    _id: "2",
    name: "Strawberry Cloud",
    slug: "strawberry-cloud",
    price: 3360,
    tag: "Seasonal",
    emoji: "🍓",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=85",
    description: "Fresh strawberry coulis folded into airy cream. Summer in every single bite.",
    bgGradient: "linear-gradient(160deg, #fff0f3 0%, #f7b8c2 100%)",
    accentColor: "#C0395A",
    category: "seasonal",
    inStock: true,
  },
  {
    _id: "3",
    name: "Midnight Espresso",
    slug: "midnight-espresso",
    price: 3600,
    tag: "Dark & Bold",
    emoji: "☕",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&q=85",
    description: "Dark roast espresso and bittersweet chocolate. For those who take their indulgence seriously.",
    bgGradient: "linear-gradient(160deg, #2c1a0e 0%, #5c3010 100%)",
    accentColor: "#D4A96A",
    category: "signature",
    inStock: true,
  },
  {
    _id: "4",
    name: "Lemon Séville",
    slug: "lemon-seville",
    price: 3200,
    tag: "Citrus",
    emoji: "🍋",
    image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&q=85",
    description: "Bright lemon curd crowns a citrus-kissed base. Tart. Radiant. Alive.",
    bgGradient: "linear-gradient(160deg, #fffde7 0%, #ffe57a 100%)",
    accentColor: "#E2A800",
    category: "classic",
    inStock: true,
  },
  {
    _id: "5",
    name: "Matcha Zen",
    slug: "matcha-zen",
    price: 3520,
    tag: "Japanese",
    emoji: "🍵",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=85",
    description: "Ceremonial grade matcha whisked into silken cream. Calm, complex, unforgettable.",
    bgGradient: "linear-gradient(160deg, #eaf5ec 0%, #81c784 100%)",
    accentColor: "#2D6A4F",
    category: "signature",
    inStock: true,
  },
  {
    _id: "6",
    name: "Caramel Noir",
    slug: "caramel-noir",
    price: 3680,
    tag: "Signature",
    emoji: "🍮",
    image: "https://images.unsplash.com/photo-1559622214-f8a9850965bb?w=600&q=85",
    description: "Burnt caramel ribbons through vanilla cream on a dark cocoa base. Pure theater.",
    bgGradient: "linear-gradient(160deg, #3d2b1f 0%, #7a4a28 100%)",
    accentColor: "#F4A261",
    category: "signature",
    inStock: true,
  },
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
        let filtered = FALLBACK;
        if (params.category) filtered = filtered.filter(p => p.category === params.category);
        if (params.search)   filtered = filtered.filter(p => p.name.toLowerCase().includes(params.search.toLowerCase()));
        setProducts(filtered);
        setError(null);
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
      } catch {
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
