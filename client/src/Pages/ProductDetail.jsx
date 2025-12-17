import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../Context/ProductContext";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { CartContext } from "../Context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { products } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);

  const product = products.find((p) => p._id === id);

  if (!product) return <p className="text-center py-5">Product not found.</p>;

  return (
    <div className="container py-5">
      <div className="row gap-3">
        <div className="col-md-5">
          <img
            src={product.images?.[0] || "/fallback.webp"}
            alt={product.name}
            className="img-fluid rounded"
            style={{ height: "410px", width: "100%", objectFit: "cover" }}
          />
        </div>

        <div className="col-md-6">
          <h3 className="fw-bold">{product.name}</h3>
          <p className="text-muted">{product.brand}</p>

          <h4 className="text-danger fw-bold">Rs. {product.price}</h4>

          <h5 className="fw-bold mt-4">Why you should buy from Luxons?</h5>
          <p>✔ 7 days Warranty</p>
          <p>✔ Delivery Time: 2 to 3 Days</p>
          <p>✔ 25,000+ Satisfied Customers</p>
          <p>✔ 100% Certified Statement Timepieces</p>

          <div className="d-grid gap-2 mt-3">
            <button className="btn btn-dark" onClick={() => addToCart(product)}>
              Add to Cart <HiOutlineShoppingBag size={20} />
            </button>

            <button className="btn btn-outline-dark">Buy It Now</button>

            <button className="btn btn-success">
              Order on WhatsApp <FaWhatsapp size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <h4 className="fw-bold text-decoration-underline">
          Product Description
        </h4>
        <p className="text-muted" style={{ textAlign: "justify" }}>
          {product.description}
        </p>
      </div>
    </div>
  );
};

export default ProductDetail;
