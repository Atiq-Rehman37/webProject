const product = require("../models/Product");

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await product.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log("Error:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  deleteProduct,
};
