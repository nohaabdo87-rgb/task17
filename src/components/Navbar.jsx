import React from "react";
import "./Navbar.css";
// import logoImg from "../../public/logo-hostig.png"

export default function Navbar() {
  return (
    <header>
      <div>
        <img src="/logo-hostig.png" alt="Logo" />
      </div>

      <ul>
        <li>Home</li>
        <li>About</li>
        <li>contact</li>
      </ul>
    </header>
  );
}
