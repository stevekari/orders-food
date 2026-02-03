import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="Contact">
      <h2 className="Contact-title">Contact Us</h2>

      <div className="Contact-wrapper">
        <form className="Contact-form">
          <div className="Form-group">
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" />
          </div>

          <div className="Form-group">
            <label>Your Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="Form-group">
            <label>Your Message</label>
            <textarea placeholder="Write your message..." rows="5"></textarea>
          </div>

          <button className="Contact-btn">Send Message</button>
        </form>

        <div className="Contact-info">
          <h3>Get in Touch</h3>
          <p>Email: support@yourapp.com</p>
          <p>Phone: +34 600 000 000</p>
          <p>Location: Barcelona, Spain</p>
        </div>
      </div>
    </div>
  );
}
