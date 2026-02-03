import React from "react";
import "./FAQ.css";

export default function FAQ() {
  return (
    <div className="FAQ">
      <h2 className="FAQ-title">Frequently Asked Questions</h2>

      <div className="FAQ-box">
        <h3>1. How do I place an order?</h3>
        <p>Browse the menu, add items to your cart, and complete checkout.</p>

        <h3>2. How long does delivery take?</h3>
        <p>Most orders arrive within 25–45 minutes depending on location.</p>

        <h3>3. Can I cancel my order?</h3>
        <p>
          If the kitchen hasn’t started preparing your food, cancellation may be
          possible. Contact us immediately.
        </p>

        <h3>4. What payment methods do you accept?</h3>
        <p>We accept major cards and secure online payments.</p>

        <h3>5. What if something is wrong with my order?</h3>
        <p>
          Contact us within 30 minutes. We’ll review the issue and offer a
          replacement or refund depending on the situation.
        </p>

        <h3>6. Is my payment information safe?</h3>
        <p>Yes. All payments are encrypted and securely processed.</p>

        <h3>7. How do I contact support?</h3>
        <p>Email us at support@kari-food.com</p>
      </div>
    </div>
  );
}
