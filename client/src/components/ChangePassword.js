import React, { useState } from "react";
import axios from "axios";

const ChangePassword = ({ user, onClose }) => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await axios.patch(
        `http://localhost:5000/api/auth/change-password/${user._id}`,
        { oldPassword, newPassword }
      );
      setMessage("Password changed successfully!");
      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Error changing password");
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        top: "50px",
        right: "0",
        padding: "15px",
        border: "1px solid #ccc",
        backgroundColor: "#fff",
        borderRadius: "8px",
        zIndex: 1000,
      }}
    >
      <h6>Change Password</h6>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Old Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          required
          style={{ display: "block", marginBottom: "5px", width: "100%" }}
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          style={{ display: "block", marginBottom: "5px", width: "100%" }}
        />
        <button type="submit" style={{ marginRight: "5px" }}>
          Update
        </button>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </form>
      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default ChangePassword;
