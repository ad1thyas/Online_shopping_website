import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "./cart/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { totalQty } = useCart();
  const hideExtrasRoutes = ["/", "/signup"];
  const showExtras = !hideExtrasRoutes.includes(location.pathname);

  return (
    <header className="navbar">
      <Link className="logo" to="/home">Shopify</Link>

      {showExtras && (
        <>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((v) => !v)}
          >☰</button>

          <nav>
            <ul id="nav-links" className={`nav-links ${open ? "open" : ""}`}>
              
              <li><Link to="/home">Home</Link></li>
              <li><Link to="/">Login</Link></li>
              <li><Link to="/signup">Sign Up</Link></li>
              <li><Link to="/cart">Cart ({totalQty})</Link></li>
              <li><Link to="/account">Account</Link></li>
            </ul>
          </nav>
        </>
      )}
    </header>
  );
};

export default Navbar;
