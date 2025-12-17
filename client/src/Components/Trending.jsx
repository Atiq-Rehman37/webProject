import React, { useContext } from "react";
import ProductCard from "./ProductCard";
import { ProductContext } from "../Context/ProductContext";
import { Link } from "react-router-dom";

const Trending = () => {
  const { products } = useContext(ProductContext);
  const topproducts = products.slice(0, 8);

  return (
    <div className="container py-3">
      <h3 className="text-center py-3">Top Selling Products</h3>

      <div className="row mx-1">
        {topproducts.map((product) => (
          <ProductCard
            key={product._id}
            id={product._id}
            name={product.name}
            image={product.images[0]}
            price={product.price}
            rating={product.rating}
            brand={product.brand}
          />
        ))}
      </div>

      <center>
        <Link to="/collection" className="btn border border-2 btn-dark">
          More Exclusives
        </Link>
      </center>
    </div>
  );
};

export default Trending;
