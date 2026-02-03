import React from "react";
import { Link } from "react-router-dom";
import "./HeroBanner.css";

export default function HeroBanner() {
  return (
    <div className="Hero">
      <div className="Hero-content">
        <h1>Welcome to Kari Food</h1>
        <p>Delicious meals, delivered fast and fresh.</p>
        <Link to="/shop" className="Hero-btn">
          Order Now
        </Link>
      </div>
    </div>
  );
}
