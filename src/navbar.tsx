import "./components/Navbar.css";

interface NavbarProps {
  onSignIn: () => void;
  onSignup: () => void;
  user: {
    name: string;
    email: string;
  };
  onProfile: () => void;
}

export default function Navbar({ onSignIn, onSignup, user, onProfile }: NavbarProps) {
  return (
    <>
      <nav id="navbar">
        <div className="nav-logo">
          <div className="nav-logo-main">ZAIQA</div>
          <div className="nav-logo-sub">Restaurant & Grill</div>
        </div>

        <div className="nav-links">
          <span className="nav-link active">Home</span>
          <span className="nav-link"><a href="#specials" className="nav-link">Special</a></span>
          <span className="nav-link"><a href="#menu" className="nav-link">Menu </a></span>
          <span className="nav-link"><a href="#about" className="nav-link">About </a></span>
          <span className="nav-link"><a href="#reservation" className="nav-link">Reservations</a></span>
          <span className="nav-link"><a href="#events" className="nav-link">Events</a></span>
          <span className="nav-link"><a href="#gallery" className="nav-link">Gallery</a></span>
         
          {user.email ? (
  <span
    className="nav-link"
    onClick={onProfile}
    style={{ cursor: "pointer" }}
  >
    👤 {user.name}
  </span>
) : (
  <>
    <span
      className="nav-link"
      onClick={onSignIn}
      style={{ cursor: "pointer" }}
    >
      Login
    </span>

    <span
      className="nav-link"
      onClick={onSignup}
      style={{ cursor: "pointer" }}
    >
      Sign Up
    </span>
  </>
)}
           <span className="nav-link"><a href="#contact" className="nav-link">Contact</a></span>
        </div>

        <div className="nav-right">
          <button
            className="btn-primary btn-book-nav"
            style={{ padding: "10px 20px", fontSize: "11px" }}
          >
            Book Table
          </button>

          <div className="cart-wrap">
            🛒
            <div
              className="cart-badge"
              style={{ display: "none" }}
            >
              0
            </div>
          </div>

          <button className="hamburger">☰</button>
        </div>
      </nav>

      <div className="mobile-nav">
        <a>🏠 Home</a>
        <a>⭐ Daily Specials</a>
        <a>🍛 Menu</a>
        <a>👨‍🍳 About Us</a>
        <a>📅 Reservation</a>
        <a>🎪 Events</a>
        <a>🖼️ Gallery</a>
        <a>⭐ Reviews</a>
        <a>📍 Location</a>
        <a>✉️ Contact</a>

        <button
          className="btn-primary"
          style={{ width: "100%", marginTop: "14px" }}
        >
          Reserve a Table
        </button>
      </div>
    </>
  );
}
