import { useState } from "react";
import "./components/Navbar.css";
interface MobileNavbarProps {
  onSignIn: () => void;
  onSignup: () => void;
}

export default function MobileNavbar({ onSignIn, onSignup, }: MobileNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="mobile-navbar">

        <div className="mobile-top">

          <div className="nav-logo">
            <div className="nav-logo-main">ZAIQA</div>
            <div className="nav-logo-sub">Restaurant & Grill</div>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>

        </div>

        <div className={`mobile-menu ${open ? "show" : ""}`}>

          <a href="#home" onClick={() => setOpen(false)}>🏠 Home</a>

          <a href="#specials" onClick={() => setOpen(false)}>⭐ Specials</a>

          <a href="#menu" onClick={() => setOpen(false)}>🍛 Menu</a>

          <a href="#about" onClick={() => setOpen(false)}>👨‍🍳 About</a>

          <a href="#reservation" onClick={() => setOpen(false)}>📅 Reservation</a>

          <a href="#events" onClick={() => setOpen(false)}>🎪 Events</a>

          <a href="#gallery" onClick={() => setOpen(false)}>🖼 Gallery</a>

        <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    onSignIn();
    setOpen(false);
  }}
>
  🔐 Login
</a>
           <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    onSignup();
    setOpen(false);
  }}
>
  📝 Sign Up
</a>
          <a href="#contact" onClick={() => setOpen(false)}>✉ Contact</a>

          <button className="btn-primary mobile-book-btn">
            Reserve a Table
          </button>

        </div>

      </nav>
    </>
  );
}