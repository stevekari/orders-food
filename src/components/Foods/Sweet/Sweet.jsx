import React, { useContext } from "react";
import { SweetItems } from "../../../data/data";
import { CartContext } from "../../context/CartContext";
import "./Sweet.css";

export default function Sweet() {
  const { addToCart } = useContext(CartContext);
  return (
    <div className="CardItems">
      {SweetItems.map((item, id) => (
        <div className="CardItems-Wrapper" key={id}>
          <img src={item.photo} alt="" className="Item-Img" />
          <div className="stars">
            <span>
              <i className="fa-solid fa-star"></i> {item.stars}
            </span>
          </div>
          <h1 className="Name-item">{item.name}</h1>
          <p className="Desc">{item.description}</p>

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
