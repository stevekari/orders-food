import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";

import "./PaymentForm.css";
import { CartContext } from "../context/CartContext";

export default function PaymentForm() {
  const navigate = useNavigate();
  const { clearCart } = useContext(CartContext);

  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    setLoading(true);

    // Fake payment processing delay
    setTimeout(() => {
      clearCart();
      navigate("/success");
    }, 2000);
  };

  return (
    <div className="payment-form">
      {loading ? (
        <div className="processing">
          <div className="spinner"></div>
          <p>Processing your payment...</p>
        </div>
      ) : (
        <>
          <h3>Payment Details</h3>

          <label>Name on Card</label>
          <input type="text" placeholder="Stephen" />

          <label>Card Number</label>
          <input type="text" placeholder="1234 5678 9012 3456" />

          <div className="row">
            <div>
              <label>Expiry</label>
              <input type="text" placeholder="MM/YY" required />
            </div>

            <div>
              <label>CVC</label>
              <input type="text" placeholder="123" required />
            </div>
          </div>

          <button className="pay-btn" onClick={handlePayment}>
            Pay Now
          </button>
        </>
      )}
    </div>
  );
}
