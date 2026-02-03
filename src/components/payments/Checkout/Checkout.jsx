// Checkout.jsx
import React, { useContext } from "react";
import "./Checkout.css";
import { CartContext } from "../../context/CartContext";
import PaymentForm from "../PaymentForm";

export default function Checkout() {
  const { cart, removeFromCart, updateQuantity, getTotal } =
    useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="Checkout">
        <h2>Your cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="Checkout">
      <h2>Your cart</h2>

      <div className="Checkout-list">
        {cart.map((item) => (
          <div key={item.id} className="Checkout-item">
            <img src={item.photo} alt={item.name} />
            <div className="Checkout-info">
              <h4>{item.name}</h4>
              <p>Price: € {item.price}</p>

              <div className="Checkout-quantity">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              <p>Subtotal: € {item.price * item.quantity}</p>

              <button
                className="Remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <div className="Checkout-summary">
          <h3>Total: € {getTotal()}</h3>
          <PaymentForm />
        </div>
      </div>
    </div>
  );
}
