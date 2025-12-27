import React from "react";
import { Link } from "react-router-dom";
import "../Navbar.css";

const SimpleHeader = () => {
  return (
    <header className="navbar">
      <Link className="logo" to="/">
        Shopify
      </Link>
    </header>
  );
};

export default SimpleHeader;
