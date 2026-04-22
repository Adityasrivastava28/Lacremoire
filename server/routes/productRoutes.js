const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
} = require("../controllers/productController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.route("/").get(getProducts).post(protect, adminOnly, createProduct);
router.route("/:id").put(protect, adminOnly, updateProduct).delete(protect, adminOnly, deleteProduct);
router.get("/slug/:slug", getProductBySlug);
router.post("/:id/reviews", protect, addReview);

module.exports = router;
