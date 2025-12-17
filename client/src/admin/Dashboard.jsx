import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const totalProducts = products.length;
  const inStock = products.filter((p) => p.stock > 0).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;

  return (
    <div>
      <h3 className="mb-4 fw-bold">Dashboard</h3>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Total Products</h6>
              <h3>{totalProducts}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">In Stock</h6>
              <h3>{inStock}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Out of Stock</h6>
              <h3>{outOfStock}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <h5>Add New Product</h5>
                <p className="text-muted">
                  Add new watches to your store inventory.
                </p>
              </div>
              <Link to="/admin/add-product" className="btn btn-dark">
                Add Product
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <h5>Manage Products</h5>
                <p className="text-muted">
                  View, edit or delete existing products.
                </p>
              </div>
              <Link to="/admin/products" className="btn btn-outline-dark">
                Product List
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Recently Added Products</h5>

          <ul className="list-group list-group-flush">
            {products.slice(0, 5).map((product) => (
              <li
                key={product._id}
                className="list-group-item d-flex justify-content-between"
              >
                <span>{product.name}</span>
                <span className="text-muted">Rs. {product.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
