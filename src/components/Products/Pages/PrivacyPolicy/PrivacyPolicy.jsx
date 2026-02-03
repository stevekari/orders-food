import React from "react";
import "./PrivacyPolicy.css";

export default function PrivacyPolicy() {
  return (
    <div className="Privacy">
      <h2 className="Privacy-title">Privacy Policy</h2>

      <div className="Privacy-box">
        <h3>1. Information We Collect</h3>
        <p>
          We collect your name, contact details, delivery address, payment
          information, and order history to provide our services.
        </p>

        <h3>2. How We Use Your Information</h3>
        <p>
          Your information is used to process orders, improve our platform,
          provide support, and send important updates.
        </p>

        <h3>3. Payment Security</h3>
        <p>
          All payments are processed securely. We do not store your full card
          details.
        </p>

        <h3>4. Cookies & Tracking</h3>
        <p>
          We use cookies to personalize your experience and analyze website
          performance.
        </p>

        <h3>5. Sharing Your Information</h3>
        <p>
          We only share necessary information with delivery partners, payment
          processors, and trusted service providers.
        </p>

        <h3>6. Your Rights</h3>
        <p>
          You may request access, correction, or deletion of your personal
          information at any time.
        </p>

        <h3>7. Data Protection</h3>
        <p>
          We use modern security measures to protect your data from unauthorized
          access.
        </p>

        <h3>8. Contact</h3>
        <p>Email: privacy@kari-food.com</p>
      </div>
    </div>
  );
}
