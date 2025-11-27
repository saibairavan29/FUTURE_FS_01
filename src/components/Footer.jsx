import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Sai Bairavan. All Rights Reserved.</p>
    </footer>
  );
}
