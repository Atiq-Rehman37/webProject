import React from "react";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { Link } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ id, name, image, price, brand, rating }) => {
  return (
    <div className="col-6 col-lg-3 mb-4">
      <Link to={`/product/${id}`} className="text-decoration-none text-dark">
        <div className="card border-0 product-card position-relative">
          {/* Image Section */}
          <div className="image-container position-relative">
            <img
              src={image || "/fallback.webp"}
              loading="lazy"
              className="card-img-top product-image"
              alt={name}
            />

            {/* Hover Add-to-Cart Icon */}
            <div className="overlay d-flex justify-content-end p-2">
              <HiOutlineShoppingBag className="product-card-icon bg-white text-dark p-2 rounded" />
            </div>

            {/* Sale Badge */}
            <div className="position-absolute top-0 start-0 p-2">
              <span className="badge bg-danger">ON SALE</span>
            </div>
          </div>

          {/* Card Body */}
          <div className="card-body product-card-body">
            <h6 className="fw-bold mb-1 product-card-title">{name}</h6>

            <small className="text-muted d-block mb-2">Brand - {brand}</small>

            <div className="d-flex justify-content-between align-items-center">
              <p className="fw-semibold mb-0">Rs. {price}.00</p>
              <p className="text-muted mb-0">⭐ {rating || "N/A"}</p>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
