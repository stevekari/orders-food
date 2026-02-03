import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <div className="Footer">
      <div className="F-Contact">
        <h1>Contact Us</h1>
        <div className="Locat">
          <i className="fa-solid fa-location-dot"></i>
          <p>
            Carretera De Rub 135, <br /> 08223 Terrassa,Barcelona
          </p>
        </div>
        <div className="Tel">
          <i className="fa-solid fa-phone"></i>
          <p>
            +34 11 22 33 44 55
            <br /> +34 11 22 33 44 55
          </p>
        </div>
        <div className="Email">
          <i className="fa-solid fa-envelope"></i>
          <p>
            <span>info@stephen.com</span> <br />
            <span>info@karikari.com</span>
          </p>
        </div>
      </div>
      <div className="F-Links">
        <h1>Our Links</h1>
        <div className="Locat">
          <p>About Us</p>
        </div>
        <div className="Tel">
          <p>Faq</p>
        </div>
        <div className="Email">
          <p>Team</p>
        </div>
        <div className="Email">
          <p>Team Details</p>
        </div>
        <div className="Email">
          <p>Testimonial</p>
        </div>
      </div>
      <div className="F-Service">
        <h1>Our Services</h1>
        <div className="Locat">
          <p>Awesome Team</p>
        </div>
        <div className="Tel">
          <p>Table Service</p>
        </div>
        <div className="Email">
          <p>Order Service</p>
        </div>
        <div className="Email">
          <p>Order Token</p>
        </div>
        <div className="Email">
          <p>Quick Delivery</p>
        </div>
        <div className="Email">
          <p>Fresh Healthy food</p>
        </div>
      </div>
      <div className="F-Help">
        <h1>Help Center</h1>
        <div className="Locat">
          <p>Service</p>
        </div>
        <div className="Tel">
          <p>Service Detail</p>
        </div>
        <div className="Email">
          <p>Coming Soon</p>
        </div>
        <div className="Email">
          <p>Under Maintenance</p>
        </div>
        <div className="Email">
          <p>Error 404</p>
        </div>
        <div className="Email">
          <p>Fresh Healthy food</p>
        </div>
      </div>
      <div className="Imgs">
        <img src="src/imgs/tom.png" />
      </div>

      <div className="Social-Media">
        <h4>Follow Us</h4>
        <div className="Social-Icons">
          <a href="#" aria-label="Facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" aria-label="Twitter">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" aria-label="YouTube">
            <i className="fab fa-youtube"></i>
          </a>
        </div>
      </div>

      <div className="Copyright">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span>Stephen Delicious Restaurant</span>. All rights reserved.
        </p>
      </div>
    </div>
  );
}
