const express = require("express");
const router = express.Router();

const controller = require("../controllers/productController");
const { protect, adminOnly } = require("../middleware/auth");

// PUBLIC (anyone can read)
router.get("/", controller.getAllProducts);

// PROTECTED (admin only)
router.post("/", protect, adminOnly, controller.createProduct);
router.put("/:id", protect, adminOnly, controller.updateProduct);
router.delete("/:id", protect, adminOnly, controller.deleteProduct);

module.exports = router;
