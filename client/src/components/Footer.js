import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>
        © 2024 Training Management System. All rights reserved.
      </p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#333",
    color: "#fff",
    textAlign: "center",
    padding: "10px 20px",
    position: "fixed",
    bottom: 0,
    width: "100%",
  },
  text: {
    margin: 0,
    fontSize: "0.9rem",
  },
};

export default Footer;
