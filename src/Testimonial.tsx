import { colors } from "./components/colors";
import { TESTIMONIALS } from "./MenueItems";
import "./mobile.css"

export default function Testimonials() {
  return (
    <section
      id="review"
      className="section-pad"
      style={{
        padding: "100px 24px",
        background: `
      radial-gradient(circle at 15% 20%, rgba(201,168,76,0.12) 0%, transparent 35%),
      radial-gradient(circle at 85% 80%, rgba(107,26,43,0.30) 0%, transparent 40%),
      radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 60%),
      linear-gradient(180deg,
        #090807 0%,
        #12090D 25%,
        #1B0B12 50%,
        #12090D 75%,
        #090807 100%)
    `,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-tag">Guest Stories</span>
          <h2 className="section-title" style={{ color: colors.cream }}>
            What Our Guests Say
          </h2>
          <div className="gold-line center" />
        </div>

        {/* Reviews Grid */}
        <div
          className="grid-3 testimonial-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 24,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="hover-lift testimonial-card"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: 32,
              }}
            >
              {/* Stars */}
              <div
                className="testimonial-stars"
                style={{
                  color: colors.gold,
                  fontSize: 14,
                  marginBottom: 12,
                }}
              >
                {"★".repeat(t.rating)}
              </div>

              {/* Review Text */}
              <p
                className="testimonial-text"
                style={{
                  color: "rgba(250,246,240,0.8)",
                  fontSize: 14,
                  lineHeight: 1.8,
                  marginBottom: 24,
                  fontStyle: "italic",
                }}
              >
                "{t.text}"
              </p>

              {/* Reviewer Info */}
              <div
                className="testimonial-user"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  paddingTop: 20,
                }}
              >
                <div
                  className="testimonial-avatar"
                  style={{
                    width: 44,
                    height: 44,
                    background:
                      "linear-gradient(135deg, #6B1A2B, #C9A84C)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 900,
                    color: "#fff",
                    fontSize: 16,
                  }}
                >
                  {t.avatar}
                </div>

                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      color: colors.cream,
                      fontSize: 14,
                    }}
                  >
                    {t.name}
                  </div>

                  <div
                    style={{
                      fontSize: 12,
                      color: colors.muted,
                    }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}