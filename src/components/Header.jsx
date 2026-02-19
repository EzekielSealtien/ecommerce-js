import React from "react";
import { Link } from "react-router";
import "./Header.css";

const Header = ({ cart, onSearch }) => {
  let totalItems = 0;
  cart.forEach((item) => {
    totalItems += item.quantity;
  });

  // Handler pour la recherche
  const handleInput = (e) => {
    if (onSearch) onSearch(e.target.value);
  };

  return (
    <div className="header">
      <div className="left-section">
        <Link
          to="/"
          className="header-link"
          style={{
            fontWeight: "bold",
            fontSize: 20,
            paddingLeft: 10,
            textDecoration: "none",
            color: "white",
          }}
        >
          Bienvenu(e)
        </Link>
      </div>

      <div className="middle-section">
        <input
          className="search-bar"
          type="text"
          placeholder="Search"
          onChange={handleInput}
        />
        <button className="search-button">
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <Link className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </Link>

        <Link className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{totalItems}</div>
          <div className="cart-text">Cart</div>
        </Link>
      </div>
    </div>
  );
};

export default Header;
