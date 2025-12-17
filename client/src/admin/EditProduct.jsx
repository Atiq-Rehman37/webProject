import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  console.log("Edit Product ID:", id);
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

  // Fetch product by ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        const result = await res.json();

        const data = result.product || result;

        console.log("Fetched product:", data);

        setFormData({
          name: data.name || "",
          description: data.description || "",
          brand: data.brand || "",
          price: data.price || "",
          category: data.category || "",
          stock: data.stock || "",
          dialShape: data.specifications?.dialShape || "",
          strapMaterial: data.specifications?.strapMaterial || "",
          waterResistant: data.specifications?.waterResistant || "",
          warranty: data.specifications?.warranty || "",
          movementType: data.specifications?.movementType || "",
          images: data.images?.join(", ") || "",
        });
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedProduct = {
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
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProduct),
      });

      if (res.ok) {
        alert("Product updated successfully!");
        navigate("/admin/products");
      } else {
        alert("Failed to update product");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h4 className="mb-4 fw-bold">Edit Product</h4>

      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Brand</label>
          <input
            type="text"
            name="brand"
            className="form-control"
            value={formData.brand}
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            rows="3"
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="col-md-4">
          <label className="form-label">Price</label>
          <input
            type="number"
            name="price"
            className="form-control"
            value={formData.price}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Stock</label>
          <input
            type="number"
            name="stock"
            className="form-control"
            value={formData.stock}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Category</label>
          <select
            name="category"
            className="form-select"
            value={formData.category}
            onChange={handleChange}
          >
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
            value={formData.dialShape}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <input
            name="strapMaterial"
            placeholder="Strap Material"
            className="form-control"
            value={formData.strapMaterial}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <input
            name="movementType"
            placeholder="Movement Type"
            className="form-control"
            value={formData.movementType}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <input
            name="waterResistant"
            placeholder="Water Resistant"
            className="form-control"
            value={formData.waterResistant}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <input
            name="warranty"
            placeholder="Warranty"
            className="form-control"
            value={formData.warranty}
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <label className="form-label">Image URLs</label>
          <input
            name="images"
            className="form-control"
            value={formData.images}
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-dark">
            Update Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
