import React, { useContext, useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ProductsContext from "../context/ProductsContext";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const { products, setProducts } = useContext(ProductsContext);
  const [product, setProduct] = useState({ title:"", price:"", category:"", image:"" });
  const navigate = useNavigate();

  useEffect(() => {
    const prod = products.find(p => p.id == id);
    if(prod) setProduct(prod);
  }, [id, products]);

  const handleChange = e => setProduct({...product,[e.target.name]:e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.put(`https://fakestoreapi.com/products/${id}`, product);
      setProducts(products.map(p => p.id == id ? res.data : p));
      alert("Product updated!");
      navigate("/");
    } catch {
      alert("Failed to update!");
    }
  };

  return (
    <DashboardLayout title="Edit Product">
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
        <button type="submit">Update Product</button>
      </form>
    </DashboardLayout>
  );
};

export default EditProduct;
