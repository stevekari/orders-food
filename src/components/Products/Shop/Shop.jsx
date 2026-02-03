import React, { useState, useContext, useMemo } from "react";
import "./Shop.css";
import { MenuItems } from "../../../data/data";
import { CartContext } from "../../context/CartContext";

export default function Shop() {
  const { addToCart } = useContext(CartContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  // Extract unique categories from your data
  const categories = [
    "all",
    ...new Set(MenuItems.map((item) => item.category)),
  ];

  // Filter + search + sort logic
  const filteredProducts = useMemo(() => {
    let items = [...MenuItems];

    // Search
    if (search.trim() !== "") {
      items = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Category filter
    if (category !== "all") {
      items = items.filter((item) => item.category === category);
    }

    // Sorting
    if (sort === "low-high") {
      items.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
      items.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      items.sort((a, b) => b.stars - a.stars);
    }

    return items;
  }, [search, category, sort]);

  return (
    <div className="Shop">
      <h2 className="Shop-title">Our Menu</h2>

      {/* Filters */}
      <div className="Shop-filters">
        <input
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : "Unknown"}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Sort by</option>
          <option value="low-high">Price: Low → High</option>
          <option value="high-low">Price: High → Low</option>
          <option value="rating">Best Rated</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="Shop-grid">
        {filteredProducts.length === 0 && (
          <p className="No-results">No products found.</p>
        )}

        {filteredProducts.map((item) => (
          <div key={item.id} className="Shop-card">
            <img src={item.photo} alt={item.name} className="Shop-img" />

            <div className="Shop-info">
              <h4>{item.name}</h4>
              <p className="Shop-desc">{item.description}</p>

              <div className="Shop-rating">⭐ {item.stars}</div>

              <div className="Shop-bottom">
                <p className="Shop-price">€ {item.price}</p>
                <button className="Shop-btn" onClick={() => addToCart(item)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
