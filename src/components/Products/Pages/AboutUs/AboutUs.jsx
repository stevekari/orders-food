import React from "react";
import "./AboutUs.css";

export default function AboutUs() {
  return (
    <div className="About">
      <h2 className="About-title">About Us</h2>

      <div className="About-wrapper">
        <div className="About-text">
          <h3>Who We Are</h3>
          <p>
            At Kari Food, we believe great meals should be simple, fresh, and
            unforgettable. Our mission is to bring delicious dishes closer to
            you with a modern, fast, and reliable ordering experience. Whether
            you're craving something spicy, sweet, or refreshing, we make sure
            every bite feels like home.
          </p>

          <p>
            Based in the heart of Barcelona, we blend creativity, passion, and
            technology to deliver a food experience that feels personal. Our
            platform is designed with care — clean, fast, and easy to use —
            because good food deserves a good experience.
          </p>

          <p>
            Every dish on our menu is crafted with quality ingredients and
            inspired by flavors from around the world. We don’t just serve food;
            we serve comfort, joy, and moments worth remembering.
          </p>
        </div>

        <div className="About-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Restaurant kitchen"
          />
        </div>
      </div>
    </div>
  );
}
