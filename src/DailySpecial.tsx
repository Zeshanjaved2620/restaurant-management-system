import { colors } from "./components/colors";
import { SPECIALS } from "./MenueItems";
import "./mobile.css"

export default function DailySpecials() {
  return (
    <section
      id="specials"
      className="daily-specials section-pad"
      style={{
        padding: "100px 24px",
        background: `
          radial-gradient(circle at 15% 20%, rgba(201,168,76,0.12) 0%, transparent 35%),
          radial-gradient(circle at 85% 80%, rgba(107,26,43,0.30) 0%, transparent 40%),
          radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 60%),
          linear-gradient(
            180deg,
            #090807 0%,
            #12090D 25%,
            #1B0B12 50%,
            #12090D 75%,
            #090807 100%
          )
        `,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="specials-container"
        style={{ maxWidth: 1200, margin: "0 auto" }}
      >
        {/* Heading */}

        <div
          className="specials-heading"
          style={{ textAlign: "center", marginBottom: 60 }}
        >
          <span className="section-tag">Today's Offers</span>

          <h2 className="section-title" style={{ color: colors.cream }}>
            Daily Specials
          </h2>

          <div className="gold-line center" />

          <p
            style={{
              color: colors.muted,
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            Curated deals crafted every day to reward our loyal guests.
          </p>
        </div>

        {/* Specials Grid */}

        <div className="specials-grid">
          {SPECIALS.map((s, i) => (
            <div
              key={i}
              className="hover-lift special-card"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(201,168,76,0.15)",
                padding: 32,
                display: "flex",
                gap: 20,
                alignItems: "flex-start",
                borderRadius: 14,
              }}
            >
              <div
                className="special-icon"
                style={{
                  width: 56,
                  height: 56,
                  background: `${s.color}22`,
                  border: `2px solid ${s.color}44`,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  flexShrink: 0,
                }}
              >
                {s.icon}
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 8,
                    flexWrap: "wrap",
                  }}
                >
                  <h3
                    className="font-display"
                    style={{
                      color: colors.cream,
                      fontSize: 20,
                      margin: 0,
                    }}
                  >
                    {s.name}
                  </h3>

                  <span
                    className="badge"
                    style={{
                      background: s.color,
                      color: "#fff",
                    }}
                  >
                    {s.tag}
                  </span>
                </div>

                <p
                  style={{
                    color: colors.muted,
                    fontSize: 14,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}