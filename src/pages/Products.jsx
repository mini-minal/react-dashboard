import React, { useContext, useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ProductsContext from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
import axios from "axios";

const Products = () => {
  const { products } = useContext(ProductsContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products/categories")
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (categoryFilter === "all" || p.category === categoryFilter)
  );

  return (
    <DashboardLayout title="Products Listing">
      <div className="serach-form">
        <input type="text" placeholder="Search..." value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} />
        <select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} >
          <option value="all">All Categories</option>
          {categories.map(cat=><option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>
      <div className="products-grid">
        {filteredProducts.length===0 ? <p style={{textAlign:"center", marginTop:"50px"}}>No products found.</p> :
          filteredProducts.map(p => <ProductCard key={p.id} product={p}/>)
        }
      </div>
    </DashboardLayout>
  );
};

export default Products;
