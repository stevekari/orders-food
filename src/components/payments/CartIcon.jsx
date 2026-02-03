import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function CartIcon() {
  const { cart } = useContext(CartContext);

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link to="/checkout" className="cart-icon">
      <i className="fa-solid fa-bag-shopping"></i>
      {count > 0 && <span className="cart-count">{count}</span>}
    </Link>
  );
}
