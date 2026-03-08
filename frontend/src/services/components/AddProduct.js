import React, { useState } from "react";
import { createProduct } from "../services/api";

function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    price: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createProduct(formData);

      setFormData({
        name: "",
        price: ""
      });

      alert("Product Added!");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Product</h2>

      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Product Name"
        required
      />

      <input
        name="price"
        type="number"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        required
      />

      <button type="submit">
        Add Product
      </button>
    </form>
  );
}

export default AddProduct;