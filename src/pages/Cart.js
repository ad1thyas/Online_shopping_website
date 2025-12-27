import React, { useState, useMemo } from "react";
import { useCart } from "../cart/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart() {
  const { items, totalQty, totalPrice, addItem, removeOne, remove, clearCart } = useCart();
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [percent, setPercent] = useState(0);
  const isValid = code.trim().toUpperCase() === "ADI2007";

  const discountedTotal = useMemo(() => {
    if (!applied || percent <= 0) return totalPrice;
    return Number((totalPrice * (100 - percent) / 100).toFixed(2));
  }, [applied, percent, totalPrice]);

  const handleApply = () => {
    if (isValid) {
      setPercent(40);
      setApplied(true);
      alert("Coupon applied! 40% off.");
    } else {
      setPercent(0);
      setApplied(false);
      alert("Invalid coupon code.");
    }
  };

 const handleCheckout = () => {
  if (items.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  navigate("/buy-now", {
    state: {
      products: items,
      discountPercent: applied ? percent : 0,
      totalBeforeDiscount: totalPrice,
      totalAfterDiscount: discountedTotal,
    },
  });
};


  if (!items.length) {
    return (
      <div className="cart-container">
        <h2>Your Cart</h2>
        <p>Your cart is empty. Go add some products!</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      <table className="cart-table">
        <thead>
          <tr>
            <th style={{ textAlign: "left" }}>Product</th>
            <th>Price</th>
            <th style={{ width: 140 }}>Qty</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it.id}>
              <td style={{ textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <img
                    src={it.image}
                    alt={it.name}
                    style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 6 }}
                  />
                  {it.name}
                </div>
              </td>
              <td>₹{it.price}</td>
              <td>
                <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
                  <button onClick={() => removeOne(it.id)}>-</button>
                  <span>{it.qty}</span>
                  <button onClick={() => addItem(it)}>+</button>
                </div>
              </td>
              <td>₹{(it.qty * it.price).toFixed(2)}</td>
              <td>
                <button onClick={() => remove(it.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-total">
        <p>Items: {totalQty}</p>
        <div className="coupon-row">
          <input
            type="text"
            placeholder="Coupon code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button onClick={handleApply}>Apply</button>
        </div>

        {applied && percent > 0 && (
          <p style={{ color: "green" }}>Discount: {percent}% off applied (ADI2007)</p>
        )}

        <p style={{ marginTop: 8 }}>
          Subtotal: <strong>₹{totalPrice.toFixed(2)}</strong>
        </p>
        <h3>
          Total: <strong>₹{discountedTotal.toFixed(2)}</strong>
        </h3>

        <button onClick={clearCart}>Clear Cart</button>
        <button
          style={{ marginLeft: 10, background: "#111", color: "#fff" }}
          onClick={handleCheckout}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
