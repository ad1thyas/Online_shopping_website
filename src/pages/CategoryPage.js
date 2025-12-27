import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../cart/CartContext";
import PRODUCTS from "./products";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null); // modal state
  const [buyHover, setBuyHover] = useState(false);
  const [cartHover, setCartHover] = useState(false);

  const handleBuyNow = (product) => {
    navigate("/buy-now", { state: { products: [product] } });
  };

  const products = PRODUCTS.filter(
    (p) => p.category.toLowerCase() === (categoryName || "").toLowerCase()
  );

  if (products.length === 0) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        No products found for {categoryName}
      </h2>
    );
  }

  return (
    <div className="category-page">
      <h2 style={{ textAlign: "center" }}>{categoryName.toUpperCase()}</h2>
      <div className="product-row">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <img
              src={p.image}
              alt={p.name}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedProduct(p)}
            />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button className="btn-buy" onClick={() => handleBuyNow(p)}>
              Buy Now
            </button>
            <button
              className="btn-cart"
              onClick={() => {
                addItem(p);
                alert(`₹{p.name} has been added to your cart!`);
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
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
              padding: 20,
              borderRadius: 12,
              maxWidth: 600,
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
            <button onClick={() => handleBuyNow(selectedProduct)}
              style={{
            margin: "20px",
            padding: "10px 20px",
            cursor: "pointer",
            color: "black",
            backgroundColor: buyHover ? "#80ec4e" : "#dcdcdc",
            border: "none",
            borderRadius: "5px",
          }}
          onMouseEnter={() => setBuyHover(true)}
          onMouseLeave={() => setBuyHover(false)}
          >Buy Now</button>
            <button
              onClick={() => {
                addItem(selectedProduct);
                alert(`₹{selectedProduct.name} added to cart`);
              }}style={{
            margin: "20px",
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
      )}

      <section>
        <button
          onClick={() => navigate(-1)}
          style={{
            margin: "20px",
            padding: "10px 20px",
            cursor: "pointer",
            color: "white",
            backgroundColor: "#007bff",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Go Back
        </button>
      </section>
    </div>
  );
}
