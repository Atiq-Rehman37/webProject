const express = require("express");
const {
  getProductById,
  updateProduct,
} = require("../controllers/editProductController");
const router = express.Router();
router.get("/products/:id", getProductById);
router.put("/products/:id", updateProduct);
module.exports = router;
