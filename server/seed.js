const mongoose = require("mongoose");
const Product = require("./models/Product");
const User = require("./models/User");
require("dotenv").config({ path: __dirname + "/.env" });
const products = [
  {
    name: "New York Classic",
    slug: "new-york-classic",
    description: "Velvet-smooth cream cheese on a buttery graham crust. The original. The irreplaceable.",
    price: 3040,
    category: "classic",
    tag: "Bestseller",
    emoji: "🏙️",
    bgGradient: "linear-gradient(135deg, #fdf6ec 0%, #f5deb3 100%)",
    accentColor: "#C9843A",
  },
  {
    name: "Strawberry Cloud",
    slug: "strawberry-cloud",
    description: "Fresh strawberry coulis folded into airy cream. Summer in every single bite.",
    price: 3360,
    category: "seasonal",
    tag: "Seasonal",
    emoji: "🍓",
    bgGradient: "linear-gradient(135deg, #fff0f3 0%, #fadadd 100%)",
    accentColor: "#C0395A",
  },
  {
    name: "Midnight Espresso",
    slug: "midnight-espresso",
    description: "Dark roast espresso and bittersweet chocolate. For those who take their indulgence seriously.",
    price: 3600,
    category: "signature",
    tag: "Dark & Bold",
    emoji: "☕",
    bgGradient: "linear-gradient(135deg, #2c1a0e 0%, #4a2c12 100%)",
    accentColor: "#D4A96A",
  },
  {
    name: "Lemon Séville",
    slug: "lemon-seville",
    description: "Bright Andalusian lemon curd crowns a citrus-kissed base. Tart. Radiant. Alive.",
    price: 3200,
    category: "classic",
    tag: "Citrus",
    emoji: "🍋",
    bgGradient: "linear-gradient(135deg, #fffde7 0%, #fffacd 100%)",
    accentColor: "#E2A800",
  },
  {
    name: "Matcha Zen",
    slug: "matcha-zen",
    description: "Ceremonial grade matcha whisked into silken cream. Calm, complex, unforgettable.",
    price: 3520,
    category: "signature",
    tag: "Japanese",
    emoji: "🍵",
    bgGradient: "linear-gradient(135deg, #eaf5ec 0%, #c8e6c9 100%)",
    accentColor: "#2D6A4F",
  },
  {
    name: "Caramel Noir",
    slug: "caramel-noir",
    description: "Burnt caramel ribbons through vanilla cream on a dark cocoa base. Pure theater.",
    price: 3680,
    category: "signature",
    tag: "Signature",
    emoji: "🍮",
    bgGradient: "linear-gradient(135deg, #3d2b1f 0%, #5c3d2e 100%)",
    accentColor: "#F4A261",
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  await Product.deleteMany();
  await User.deleteMany();

  // Create admin user
  await User.create({
    name: "Admin",
    email: "admin@ladouceur.in",
    password: "admin123",
    isAdmin: true,
  });

  await Product.insertMany(products);

  console.log("✅ Database seeded successfully!");
  console.log("Admin: admin@ladouceur.in / admin123");
  process.exit();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
