import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Topbar.css";

export default function TopBar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  return (
    <nav className="TopBar">
      <img src="src/imgs/kari.png" alt="" className="IMG-K" />
      <div className="Nav-Items">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>

        <div
          className="Dropdown"
          onMouseEnter={() => setOpenDropdown("pages")}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <NavLink
            to="/pages"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Pages
          </NavLink>

          {openDropdown === "pages" && (
            <div className="Dropdown-Menu">
              <Link to="/pages/about">About Us</Link>
              <Link to="/pages/faq">FAQ</Link>
              <Link to="/pages/terms">Terms & Conditions</Link>
            </div>
          )}
        </div>

        <NavLink
          to="/shop"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Shop
        </NavLink>
        <NavLink
          to="/blog"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Blog
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Contact Us
        </NavLink>
        <div className="Logo">
          <i className="fa-solid fa-user"></i>
          <Link to="/checkout">
            <i className="fa-solid fa-bag-shopping"></i>
          </Link>
        </div>
      </div>
    </nav>
  );
}
