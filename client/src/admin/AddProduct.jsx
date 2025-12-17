import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    brand: "",
    price: "",
    category: "",
    stock: "",
    dialShape: "",
    strapMaterial: "",
    waterResistant: "",
    warranty: "",
    movementType: "",
    images: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      name: formData.name,
      description: formData.description,
      brand: formData.brand,
      price: Number(formData.price),
      category: formData.category,
      stock: Number(formData.stock),
      specifications: {
        dialShape: formData.dialShape,
        strapMaterial: formData.strapMaterial,
        waterResistant: formData.waterResistant,
        warranty: formData.warranty,
        movementType: formData.movementType,
      },
      images: formData.images.split(","),
    };

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      if (res.ok) {
        alert("Product added successfully!");
        navigate("/admin/products");
      } else {
        alert("Failed to add product");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h4 className="mb-4 fw-bold">Add Product</h4>

      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            required
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Brand</label>
          <input
            type="text"
            name="brand"
            className="form-control"
            required
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            rows="3"
            required
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="col-md-4">
          <label className="form-label">Price</label>
          <input
            type="number"
            name="price"
            className="form-control"
            required
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Stock</label>
          <input
            type="number"
            name="stock"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Category</label>
          <select
            name="category"
            className="form-select"
            required
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="Watch">Watch</option>
            <option value="Luxury">Luxury</option>
            <option value="Smart Watch">Smart Watch</option>
          </select>
        </div>

        <h6 className="mt-4">Specifications</h6>

        <div className="col-md-4">
          <input
            name="dialShape"
            placeholder="Dial Shape"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <input
            name="strapMaterial"
            placeholder="Strap Material"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <input
            name="movementType"
            placeholder="Movement Type"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <input
            name="waterResistant"
            placeholder="Water Resistant"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <input
            name="warranty"
            placeholder="Warranty"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <label className="form-label">Image URLs (comma separated)</label>
          <input
            name="images"
            className="form-control"
            placeholder="https://res.cloudinary.com/..., https://..."
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-dark">
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
