const exprees = require("express");
const router = exprees.Router();
const { allProducts } = require("../controllers/productController");

// Sample product route
router.get("/products", allProducts);

module.exports = router;
