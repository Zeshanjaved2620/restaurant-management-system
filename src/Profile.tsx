import { colors } from "./components/colors";

interface UserProfileProps {
  user: {
    name: string;
    email: string;
  };
  reservations?: any[];
  orders?: any[];
  reviews?: any[];
  favourites?: any[];
  newsletter?: boolean;
  messages?: any[];
  onClose: () => void;
  
  onLogout: () => void; 
}

export default function UserProfile({
  user,
  reservations = [],
  orders = [],
  reviews = [],
  favourites = [],
  newsletter = false,
  messages = [],
  onClose,
  onLogout,
}: UserProfileProps) {
  return (
    <div className="signin-overlay">
      <div className="signin-box">

        <button
          className="signin-close"
          onClick={onClose}
        >
          ✕
        </button>

        <div
          style={{
            textAlign: "center",
            marginBottom: "25px",
          }}
        >
          <div style={{ fontSize: "70px" }}>👤</div>

          <h2 style={{ color: colors.gold }}>
            Welcome {user.name}
          </h2>

          <p style={{ color: colors.muted }}>
            {user.email}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div className="profile-card">
            🍽 My Reservations ({reservations.length})
          </div>

          <div className="profile-card">
            <strong>🛒 My Orders ({orders.length})</strong>

            {orders.length > 0 && (
              <div
                style={{
                  marginTop: 10,
                  textAlign: "left",
                  fontSize: 13,
                }}
              >
                {orders.map((order, index) => (
                  <div
                    key={index}
                    style={{
                      padding: "6px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div>{order.name}</div>

                    <small style={{ color: colors.muted }}>
                      {order.category} • {order.price}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="profile-card">
            ⭐ My Reviews ({reviews.length})
          </div>

          <div className="profile-card">
            ❤️ Favourite Items ({favourites.length})
          </div>

          <div className="profile-card">
            📧 Newsletter :{" "}
            {newsletter ? "Subscribed ✅" : "Not Subscribed ❌"}
          </div>

          <div className="profile-card">
            📩 Contact Messages ({messages.length})
          </div>
        </div>

        <button
          className="btn-primary"
          style={{
            width: "100%",
            marginTop: "25px",
          }}
          onClick={onLogout}
        >
          Logout
        </button>

      </div>
    </div>
  );
}