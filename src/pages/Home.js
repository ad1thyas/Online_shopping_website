// src/components/Home.js
import React, { useState } from "react";
import { useCart } from "../cart/CartContext";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import phone from "../images/phone.jpg";
import computer from "../images/computer.jpg";
import smartwatch from "../images/smartwatch.jpg";
import camera from "../images/camera.jpg";
import headphone from "../images/headphone.jpg";
import gaming from "../images/gaming.jpg";
import phone1 from "../images/phone.png";
import delivery from "../images/delivery.png";
import moneyback from "../images/moneyback.png";
import banner from "../images/banner.png";

import Footer from "./footer.js";
import PRODUCTS from "./products";

const CATEGORIES = [
  { name: "Phones", route: "phones", image: phone },
  { name: "Computers", route: "computers", image: computer },
  { name: "SmartWatch", route: "smartwatch", image: smartwatch },
  { name: "Camera", route: "camera", image: camera },
  { name: "HeadPhones", route: "headphones", image: headphone },
  { name: "Gaming", route: "gaming", image: gaming },
];

export default function Home() {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState(""); 
  const [selectedProduct, setSelectedProduct] = useState(null); // modal state
  const [buyHover, setBuyHover] = useState(false);
  const [cartHover, setCartHover] = useState(false);

  // Prepare minimal product object to pass to cart or payment
  const prepareProduct = (product) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    qty: 1,
  });

  const handleBuyNow = (product) => {
    const productForOrder = prepareProduct(product);
    navigate("/buy-now", { state: { products: [productForOrder] } });
  };

  const handleAddToCart = (product) => {
    const productForCart = prepareProduct(product);
    addItem(productForCart);
    alert(`${product.name} added to cart`);
  };

  const featuredProducts = PRODUCTS.filter(
    (p) =>
      p.featured &&
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-container">
      {/* Hero Banner */}
      <section className="hero-banner">
        <img src={banner} alt="Banner" />
      </section>

      {/* Search Bar */}
      <section>
        <div className="search-bar" style={{ margin: "20px 0", textAlign: "center" }}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: "10px", width: "300px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>
      </section>

      {/* Explore Products */}
      <h2>Explore Our Products</h2>
      <div className="product-row">
        {featuredProducts.map((p) => (
          <div className="product-card" key={p.id}>
            <img
              src={p.image}
              alt={p.name}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedProduct(p)}
            />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button className="btn-buy" onClick={() => handleBuyNow(p)}>Buy Now</button>
            <button className="btn-cart" onClick={() => handleAddToCart(p)}>Add to Cart</button>
          </div>
        ))}
        {featuredProducts.length === 0 && (
          <p style={{ textAlign: "center", width: "100%", marginTop: "20px" }}>
            No products found.
          </p>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="product-detail-modal"
          onClick={() => setSelectedProduct(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: 30,
              borderRadius: 12,
              maxWidth: 500,
              width: "90%",
              position: "relative",
            }}
          >
            <button
              style={{ position: "absolute", top: 10, right: 10 }}
              onClick={() => setSelectedProduct(null)}
            >
              X
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              style={{ width: "100%", borderRadius: 12, marginBottom: 10 }}
            />
            <h3>{selectedProduct.name}</h3>
            <p><strong>Price:</strong> ₹{selectedProduct.price}</p>
            <p><strong>Category:</strong> {selectedProduct.category}</p>
            <p><strong>Description:</strong> {selectedProduct.description}</p>
            <p><strong>Features:</strong> {selectedProduct.features.join(", ")}</p>

            <div style={{ marginTop: "20px" }}>
              <button
                onClick={() => handleBuyNow(selectedProduct)}
                style={{
                  marginRight: "10px",
                  padding: "10px 20px",
                  cursor: "pointer",
                  color: "black",
                  backgroundColor: buyHover ? "#80ec4e" : "#dcdcdc",
                  border: "none",
                  borderRadius: "5px",
                }}
                onMouseEnter={() => setBuyHover(true)}
                onMouseLeave={() => setBuyHover(false)}
              >
                Buy Now
              </button>
              <button
                onClick={() => handleAddToCart(selectedProduct)}
                style={{
                  padding: "10px 20px",
                  cursor: "pointer",
                  color: "white",
                  backgroundColor: cartHover ? "#3744ff" : "#000000",
                  border: "none",
                  borderRadius: "5px",
                }}
                onMouseEnter={() => setCartHover(true)}
                onMouseLeave={() => setCartHover(false)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Browse by Category */}
      <section className="categories-container">
        <h2>Browse By Category</h2>
        <div className="categories-row">
          {CATEGORIES.map((cat) => (
            <div
              className="category-card"
              key={cat.name} 
              onClick={() => navigate(`/category/${cat.route}`)}
            >
              <img src={cat.image} alt={cat.name} className="category-img" />
              <p>{cat.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="services-highlights">
        <div className="service-box">
          <img src={delivery} alt="Delivery" />
          <h4>FREE AND FAST DELIVERY</h4>
          <p>Free delivery for all orders over ₹140</p>
        </div>
        <div className="service-box">
          <img src={phone1} alt="Customer Service" />
          <h4>24/7 CUSTOMER SERVICE</h4>
          <p>Friendly 24/7 customer support</p>
        </div>
        <div className="service-box">
          <img src={moneyback} alt="Money Back"/>
          <h4>MONEY BACK GUARANTEE</h4>
          <p>We return money within 30 days</p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
