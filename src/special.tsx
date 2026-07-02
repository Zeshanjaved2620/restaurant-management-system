import { colors } from "./components/colors";
import "./mobile.css";

const specials = [
  {
    name: "Royal Mutton Karahi",
    emoji: "🍛",
    price: "Rs. 2,950",
    description:
      "Slow-cooked mutton with traditional spices and fresh tomatoes.",
  },
  {
    name: "Lahori Chicken Handi",
    emoji: "🍗",
    price: "Rs. 2,250",
    description:
      "Creamy chicken handi cooked with aromatic herbs and butter.",
  },
  {
    name: "Seekh Kebab Platter",
    emoji: "🍢",
    price: "Rs. 1,850",
    description:
      "Juicy charcoal-grilled seekh kebabs served with mint chutney.",
  },
];

export default function Special() {
  return (
    <section
  id="specials"
   style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `
          radial-gradient(ellipse at 60% 40%, rgba(107,26,43,0.55) 0%, transparent 60%),
          radial-gradient(ellipse at 20% 80%, rgba(201,168,76,0.15) 0%, transparent 50%),
          linear-gradient(180deg, #0E0C0A 0%, #1a0a0e 50%, #0E0C0A 100%)
        `,
        overflow: "hidden",
        zIndex: 1,
      }}
>
      {/* Background Video */}
    <video
    className="special-video"
    autoPlay
    muted
    loop
    playsInline
  >
    <source src="/videos/special.mp4" type="video/mp4" />
  </video>

<div className="special-overlay"></div>



      {/* Content */}
      <div
  style={{
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "80px 20px",
  }}
>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <span
            style={{
              color: colors.gold,
              letterSpacing: 3,
              textTransform: "uppercase",
              fontSize: 12,
            }}
          >
            Chef's Selection
          </span>

          <h2
            style={{
              color: colors.cream,
              fontSize: "clamp(36px,5vw,60px)",
              marginTop: 16,
              marginBottom: 16,
            }}
          >
            Today's Specials
          </h2>

          <p
            style={{
              color: colors.muted,
              maxWidth: 600,
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            Experience our chef's handpicked signature dishes, prepared fresh
            every day with authentic Pakistani flavors.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: 30,
          }}
        >
          {specials.map((item) => (
            <div
              key={item.name}
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 20,
                padding: 30,
                textAlign: "center",
                backdropFilter: "blur(10px)",
              }}
            >
              <div style={{ fontSize: 60 }}>{item.emoji}</div>

              <h3
                style={{
                  color: colors.cream,
                  marginTop: 20,
                  fontSize: 24,
                }}
              >
                {item.name}
              </h3>

              <p
                style={{
                  color: colors.muted,
                  margin: "16px 0",
                  lineHeight: 1.7,
                }}
              >
                {item.description}
              </p>

              <div
                style={{
                  color: colors.gold,
                  fontSize: 22,
                  fontWeight: 700,
                  marginBottom: 20,
                }}
              >
                {item.price}
              </div>

              <button
                style={{
                  background: colors.gold,
                  color: colors.dark,
                  border: "none",
                  padding: "14px 28px",
                  borderRadius: 40,
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}