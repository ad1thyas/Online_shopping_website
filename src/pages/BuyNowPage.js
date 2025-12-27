import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function BuyNowPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract all values passed from Cart.js
  const {
    products = [],
    discountPercent = 0,
    totalBeforeDiscount = 0,
    totalAfterDiscount = 0,
  } = location.state || {};

  if (!products.length) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        No products in cart
      </h2>
    );
  }

  // Fallback in case values are missing
  const subtotal =
    totalBeforeDiscount ||
    products.reduce((sum, p) => sum + p.price * (p.qty || 1), 0);

  const discountedTotal =
    totalAfterDiscount ||
    Number(((subtotal * (100 - discountPercent)) / 100).toFixed(2));

  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", gap: "40px" }}>
      <h2 style={{ marginBottom: "20px" }}>Order Summary</h2>

      {/* List all products */}
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "30px",
            border: "1px solid #ccc",
            borderRadius: "12px",
            padding: "20px",
            alignItems: "center",
          }}
        >
          {/* Left: Product Image */}
          <div style={{ flex: "1", textAlign: "center" }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", maxWidth: "250px", borderRadius: "12px" }}
            />
          </div>

          {/* Right: Product Details */}
          <div style={{ flex: "2", display: "flex", flexDirection: "column" }}>
            <h3>{product.name}</h3>
            <p style={{ color: "#f72929ff", margin: "10px 0" }}>
              Price: ₹{product.price}
            </p>
            <p>Quantity: {product.qty || 1}</p>
            <p>Subtotal: ₹{(product.price * (product.qty || 1)).toFixed(2)}</p>
          </div>
        </div>
      ))}

      {/* Totals Section */}
      <div style={{ textAlign: "right", marginTop: "30px" }}>
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>

        {discountPercent > 0 && (
          <p style={{ color: "green" }}>
            Discount ({discountPercent}%): -₹{(subtotal - discountedTotal).toFixed(2)}
          </p>
        )}

        <h3>Total Amount: ₹{discountedTotal.toFixed(2)}</h3>
      </div>

      {/* Proceed Button */}
      <button
        style={{
          background: "#007bff",
          color: "#fff",
          padding: "12px 25px",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer",
          marginTop: "20px",
        }}
        onClick={() =>
          navigate("/payment", {
            state: {
              products,
              discountPercent,
              totalBeforeDiscount: subtotal,
              totalAfterDiscount: discountedTotal,
            },
          })
        }
      >
        Proceed to Payment
      </button>
    </div>
  );
}
