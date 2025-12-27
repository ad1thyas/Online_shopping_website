import React from "react";
import "./footer.css"; 
import playstore from "../images/playstore.png";
import appstore from "../images/applestore.png";  

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-column">
          <h4>Exclusive</h4>
          <p>Subscribe</p>
          <p>Get 10% off your first order</p>
          <div className="subscribe-box">
            <input type="email" placeholder="Enter your email" />
            <button>➤</button>
          </div>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <p>Help Center</p>
          <p>Contact Us</p>
          <p>Product Support</p>
        </div>

        <div className="footer-column">
          <h4>Account</h4>
          <p>My Account</p>
          <p>Login / Register</p>
          <p>Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>

        <div className="footer-column">
          <h4>Quick Link</h4>
          <p>Privacy Policy</p>
          <p>Terms Of Use</p>
          <p>FAQ</p>
          <p>Contact</p>
        </div>

        <div className="footer-column">
          <h4>Download App</h4>
          <div className="store-icons">
            <img src={playstore} alt="Google Play" />
            <img src={appstore} alt="App Store" />
          </div>
          <div className="social-icons">
            <i className="fab fa-facebook-f" />
            <i className="fab fa-twitter" />
            <i className="fab fa-instagram" />
            <i className="fab fa-linkedin-in" />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright Rimel 2022. All rights reserved</p>
      </div>
    </footer>
  );
}
