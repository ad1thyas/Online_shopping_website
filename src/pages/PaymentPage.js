// src/pages/PaymentPage.js
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { products = [], discountPercent = 0 } = location.state || {};

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
  const userEmail = loggedInUser.email;

  const [user, setUser] = useState(null);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (userEmail) {
      fetch(`http://localhost:5000/api/users/${userEmail}`)
        .then((res) => res.json())
        .then((data) => setUser(data))
        .catch((err) => console.error("Error fetching user:", err));
    }
  }, [userEmail]);

  if (!products.length) {
    return <h2 style={{ textAlign: "center", marginTop: "20px" }}>No products to pay for</h2>;
  }

  const subtotal = products.reduce((sum, p) => sum + p.price * (p.qty || 1), 0);
  const totalAmount = Number((subtotal * (100 - discountPercent) / 100).toFixed(2));

  const handlePayment = async () => {
    if (!user || !user.name || !phone || !address) {
      alert("Please fill all details before payment.");
      return;
    }

    const orderData = {
      userId: user.id,
      userName: user.name,
      items: products.map(p => ({
        productId: p.id,
        name: p.name,
        quantity: p.qty || 1,
        price: p.price
      })),
      totalPrice: totalAmount,
      discountPercent,
      address,
      status: "Paid"
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });

      if (!res.ok) throw new Error("Failed to save order");

      // --- Generate PDF ---
      const doc = new jsPDF();
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("Payment Receipt", 105, 20, { align: "center" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      let y = 35;
      doc.text(`Name: ${user.name}`, 14, y); y += 7;
      doc.text(`Email: ${user.email}`, 14, y); y += 7;
      doc.text(`Phone: ${phone}`, 14, y); y += 7;

      const addressLines = doc.splitTextToSize(`Address: ${address}`, 180);
      doc.text(addressLines, 14, y);
      y += addressLines.length * 7 + 5;

      products.forEach((p, index) => {
        const lineTotal = p.price * (p.qty || 1);
        const productLine = `${index + 1}. ${p.name} - Rs.${p.price} x ${p.qty || 1} = Rs.${lineTotal.toFixed(2)}`;
        const lines = doc.splitTextToSize(productLine, 180);
        doc.text(lines, 14, y);
        y += lines.length * 7;
      });

      y += 5;
      doc.text(`Subtotal: Rs.${subtotal.toFixed(2)}`, 14, y); y += 7;

      if (discountPercent > 0) {
        doc.text(`Discount (${discountPercent}%): -Rs.${(subtotal - totalAmount).toFixed(2)}`, 14, y);
        y += 7;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text(`Total Paid: Rs.${totalAmount.toFixed(2)}`, 14, y + 10);

      doc.save("bill.pdf");

      alert("✅ Payment Successful! Order saved & bill downloaded.");
      navigate("/home");

    } catch (error) {
      console.error("Payment error:", error);
      alert("❌ Payment failed. Try again.");
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px" }}>
      <h2>Payment Summary</h2>

      <div style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Full Name"
          value={user?.name || ""}
          onChange={e => setUser({ ...user, name: e.target.value })}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <textarea
          placeholder="Address"
          value={address}
          onChange={e => setAddress(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
      </div>

      {products.map((product, index) => (
        <div key={index} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #ccc", padding: "10px 0" }}>
          <div>{product.name}</div>
          <div>₹{product.price} x {product.qty || 1} = ₹{(product.price * (product.qty || 1)).toFixed(2)}</div>
        </div>
      ))}

      <div style={{ textAlign: "right", marginTop: "20px" }}>
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        {discountPercent > 0 && <p style={{ color: "green" }}>Discount ({discountPercent}%): -₹{(subtotal - totalAmount).toFixed(2)}</p>}
        <h3>Total: ₹{totalAmount.toFixed(2)}</h3>
      </div>

      <button
        style={{ background: "#007bff", color: "#fff", padding: "12px 25px", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer", marginTop: "20px" }}
        onClick={handlePayment}
      >
        Pay Now
      </button>
    </div>
  );
}
