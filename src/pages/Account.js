import React, { useState, useEffect } from "react";
import "./Form.css";

const Account = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // Load logged-in user from localStorage
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (storedUser) setUser(storedUser);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditToggle = async () => {
    if (isEditing) {
      try {
        // Update MongoDB via backend API
        const res = await fetch(
          `http://localhost:5000/api/users/${user.email}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user),
          }
        );

        if (!res.ok) throw new Error("Failed to update user in DB");

        const updatedUser = await res.json();

        // Update localStorage
        localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

        alert("✅ Profile updated successfully!");
      } catch (error) {
        console.error("Update error:", error);
        alert("❌ Failed to update profile. Try again.");
      }
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="form-container">
      <h2>Your Profile</h2>
      <form className="form-box">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={user.name}
          onChange={handleChange}
          disabled={!isEditing}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          disabled
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={user.address || ""}
          onChange={handleChange}
          disabled={!isEditing}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password || ""}
          onChange={handleChange}
          disabled={!isEditing}
        />

        <button
          type="button"
          className="btn-primary"
          onClick={handleEditToggle}
        >
          {isEditing ? "Save Changes" : "Edit Profile"}
        </button>
      </form>
    </div>
  );
};

export default Account;
