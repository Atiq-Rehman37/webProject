const Product = require("../models/Product");

const addProduct = async (req, res) => {
  try {
    const data = req.body;

    const newProduct = new Product(data);
    await newProduct.save(); // IMPORTANT

    res.status(201).json({
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    console.log("Error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { addProduct };
