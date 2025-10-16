import React, { useState } from "react";

const products = [
  { name: "Notebook", price: 50, category: "Stationery" },
  { name: "Pen", price: 10, category: "Stationery" },
  { name: "Backpack", price: 1200, category: "Bags" },
  { name: "Laptop Bag", price: 1500, category: "Bags" },
  { name: "Headphones", price: 2500, category: "Electronics" },
  { name: "Mouse", price: 800, category: "Electronics" },
];

const ProductList = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  
  const categories = ["All", ...new Set(products.map((p) => p.category))];


  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Product List</h2>

      <div style={{ marginBottom: "20px" }}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              marginRight: "10px",
              padding: "8px 16px",
              backgroundColor:
                selectedCategory === category ? "#4CAF50" : "#f0f0f0",
              color: selectedCategory === category ? "#fff" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <ul>
        {filteredProducts.map((product, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <strong>{product.name}</strong> - ₹{product.price} (
            {product.category})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
