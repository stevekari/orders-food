// CardItems.jsx
import React, { useContext } from "react";
import "./CardItems.css";
import { MenuItems } from "../../data/data";

import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function CardItems() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="CardItems">
      {MenuItems.map((item, index) => (
        <div key={index} className="CardItems-Wrapper">
          <Link to={`/checkout/${item.id}`} className="A_link">
            <div className="CardItems-Link">
              <p className="Percent">30%</p>
              <img className="Item-Img" src={item.photo} alt={item.name} />
              <div className="stars">
                <span>
                  <i className="fa-solid fa-star"></i> {item.stars}
                </span>
              </div>
              <h4 className="Name-item">{item.name}</h4>
              <p className="Desc">{item.description}</p>
            </div>
          </Link>

          <div className="Add-BTN">
            <p className="Price">€ {item.price}</p>
            <button onClick={() => addToCart(item)} className="btn Btn-Items">
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
