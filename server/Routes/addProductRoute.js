const express = require("express");
const router = express.Router();
const { addProduct } = require("../controllers/addProductController");

// Route to add a new product
router.post("/addproduct", addProduct);

module.exports = router;
