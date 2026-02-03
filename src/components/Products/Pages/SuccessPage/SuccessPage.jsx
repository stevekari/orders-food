import React from "react";
import { Link } from "react-router-dom";
import "./SuccessPage.css";

export default function SuccessPage() {
  return (
    <div className="Success">
      <h1>🎉 Order Successful!</h1>
      <p>Thank you for your purchase. Your food is on the way!</p>
      <p>Estimated delivery time: 30–45 minutes</p>

      <Link to="/shop" className="BackShop">
        Continue Shopping
      </Link>
    </div>
  );
}
