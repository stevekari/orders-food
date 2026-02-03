import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Items.css";

export default function Items() {
  return (
    <div>
      <div className="Items">
        <div className="Icons-Links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "F-child" : "")}
          >
            <i className="fa-solid fa-cloud-meatball"></i>
            All
          </NavLink>
          <NavLink
            to="/drinks"
            className={({ isActive }) => (isActive ? "F-child" : "")}
          >
            <i className="fa-solid fa-champagne-glasses"></i>
            Drinks
          </NavLink>
          <NavLink
            to="/pizza"
            className={({ isActive }) => (isActive ? "F-child" : "")}
          >
            <i className="fa-solid fa-pizza-slice"></i>
            Pizza
          </NavLink>
          <NavLink
            to="/salad"
            className={({ isActive }) => (isActive ? "F-child" : "")}
          >
            <i className="fa-solid fa-bowl-rice"></i>
            Salad
          </NavLink>
          <NavLink
            to="/spicy"
            className={({ isActive }) => (isActive ? "F-child" : "")}
          >
            <i className="fa-solid fa-pepper-hot"></i>
            Spicy
          </NavLink>
          <NavLink
            to="/sweet"
            className={({ isActive }) => (isActive ? "F-child" : "")}
          >
            <i className="fa-solid fa-ice-cream"></i>
            Sweets
          </NavLink>
        </div>
        <div className="Alls">
          <Link to="/checkout">View All</Link>
        </div>
      </div>
    </div>
  );
}
