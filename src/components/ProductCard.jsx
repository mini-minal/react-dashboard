import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import ProductsContext from "../context/ProductsContext";
import axios from "axios";

const ProductCard = ({ product }) => {
  const { setProducts } = useContext(ProductsContext);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure?")) return;
    try {
      setDeleting(true);
      await axios.delete(`https://fakestoreapi.com/products/${product.id}`);
      setProducts(prev => prev.filter(p => p.id !== product.id));
      alert("✅ Deleted!");
    } catch {
      alert("❌ Failed!");
    } finally { setDeleting(false); }
  };

  return (

    <div className="product-card">
        <img src={product.image} alt={product.title} />
        <div className="content">
            <h2>{product.title}</h2>
            <div className="meta-info">
                <div className="category">{product.category}</div>
                <div className="price">${product.price}</div>
            </div>
            <div className="buttons">
                <Link to={`/edit/${product.id}`}>Edit</Link>
                <button onClick={handleDelete} disabled={deleting}>
                {deleting ? "Deleting..." : "Delete"}
                </button>
                {/* <a href="/edit/14" data-discover="true"><i className="fas fa-edit"></i>Edit</a>
                <button><i className="fas fa-trash"></i>Delete</button> */}
            </div>
        </div>
    </div>

  );
};

export default ProductCard;
