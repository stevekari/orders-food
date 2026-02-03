import React from "react";
import "./RefundPolicy.css";

export default function RefundPolicy() {
  return (
    <div className="Refund">
      <h2 className="Refund-title">Refund Policy</h2>

      <div className="Refund-box">
        <h3>1. Order Cancellations</h3>
        <p>
          Once an order is confirmed and sent to the kitchen, cancellation may
          not be possible. If you need to cancel, contact us immediately and we
          will do our best to assist.
        </p>

        <h3>2. Incorrect or Missing Items</h3>
        <p>
          If your order arrives with missing or incorrect items, notify us
          within 30 minutes. Depending on availability, we may offer a
          replacement, partial refund, or store credit.
        </p>

        <h3>3. Food Quality Issues</h3>
        <p>
          If you believe the food quality is not acceptable, contact us with
          details and, if possible, a photo. Refunds or replacements are handled
          case‑by‑case.
        </p>

        <h3>4. Delivery Delays</h3>
        <p>
          Delivery times may vary due to traffic, weather, or high demand.
          Refunds for delays are not guaranteed but may be considered if the
          delay is significant.
        </p>

        <h3>5. Payment Issues</h3>
        <p>
          If you were charged incorrectly or notice a billing error, contact us
          immediately. We will investigate and resolve the issue quickly.
        </p>

        <h3>6. Refund Processing</h3>
        <p>
          Approved refunds are processed through the original payment method.
          Processing times depend on your bank or payment provider.
        </p>

        <h3>7. Contact</h3>
        <p>Email us at: support@kari-food.com</p>
      </div>
    </div>
  );
}
