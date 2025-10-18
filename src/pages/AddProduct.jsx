import React, { useContext, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ProductsContext from "../context/ProductsContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const { products, setProducts } = useContext(ProductsContext);
  const [product, setProduct] = useState({ title:"", price:"", category:"", image:"" });
  const navigate = useNavigate();

  const handleChange = e => setProduct({...product,[e.target.name]:e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("https://fakestoreapi.com/products", product);
      setProducts([...products, res.data]);
      alert("Product added!");
      navigate("/");
    } catch {
      alert("Failed to add!");
    }
  };

  return (
    <DashboardLayout title="Add Product">
      <form onSubmit={handleSubmit}>
        <div className="input-content">
          <h3> Name</h3>
          <input type="text" name="title" placeholder="Title" value={product.title} onChange={handleChange} required/>
        </div>
        <div className="input-content">
          <h3> Price</h3>
          <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} required/>
        </div>
        <div className="input-content">
          <h3> Category</h3>
          <input type="text" name="category" placeholder="Category" value={product.category} onChange={handleChange} required/>
        </div>
        <div className="input-content">
          <h3> Image Path</h3>
          <input type="text" name="image" placeholder="Image URL" value={product.image} onChange={handleChange} required/>
        </div>
        <button type="submit">Add Product</button>
      </form>
    </DashboardLayout>
  );
};

export default AddProduct;
