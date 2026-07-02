import { colors } from "./components/colors";
import "./mobile.css"

interface FooterProps {
  scrollTo: (id: string) => void;
}

export default function Footer({ scrollTo }: FooterProps) {
  return (
    <footer
      style={{
        background: "#070504",
        borderTop: "1px solid rgba(201,168,76,0.15)",
        padding: "60px 24px 32px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Footer Grid */}
        <div
          className="grid-4 footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 48,
            marginBottom: 48,
          }}
        >

          {/* Brand */}
          <div className="footer-brand">
            <div
              className="font-cinzel"
              style={{
                fontSize: 24,
                letterSpacing: 4,
                color: colors.gold,
                marginBottom: 4,
              }}
            >
              ZAIQA
            </div>

            <div
              style={{
                fontSize: 10,
                letterSpacing: 5,
                color: colors.muted,
                marginBottom: 20,
              }}
            >
              RESTAURANT & GRILL
            </div>

            <p
              style={{
                color: colors.muted,
                fontSize: 13,
                lineHeight: 1.8,
                marginBottom: 20,
              }}
            >
              Serving authentic Pakistani cuisine with love since 2010. Your
              table awaits.
            </p>

            <div className="footer-social" style={{ display: "flex", gap: 10 }}>
              {["📸", "👍", "🎵", "▶️"].map((e, i) => (
                <div
                  key={i}
                  className="social-btn"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {e}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-column">
            <h4
              style={{
                color: colors.cream,
                fontSize: 13,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              Navigation
            </h4>

            {["Home", "Menu", "About", "Events", "Gallery", "Contact"].map(
              (l) => (
                <div
                  key={l}
                  className="hover-gold"
                  style={{
                    color: colors.muted,
                    fontSize: 13,
                    padding: "6px 0",
                    cursor: "pointer",
                  }}
                  onClick={() => scrollTo(l.toLowerCase())}
                >
                  {l}
                </div>
              )
            )}
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4
              style={{
                color: colors.cream,
                fontSize: 13,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              Services
            </h4>

            {[
              "Dine In",
              "Takeaway",
              "Catering",
              "Private Events",
              "Cooking Classes",
              "Gift Cards",
            ].map((s) => (
              <div
                key={s}
                style={{
                  color: colors.muted,
                  fontSize: 13,
                  padding: "6px 0",
                }}
              >
                {s}
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4
              style={{
                color: colors.cream,
                fontSize: 13,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              Contact
            </h4>

            {[
              "27 MM Alam Road, Gulberg III, Lahore",
              "hello@zaiqalahore.pk",
              "+92 42 3571 8800",
              "Mon-Thu: 12PM – 11PM",
              "Fri-Sun: 12PM – 1AM",
            ].map((c, i) => (
              <div
                key={i}
                style={{
                  color: colors.muted,
                  fontSize: 13,
                  padding: "6px 0",
                  lineHeight: 1.5,
                }}
              >
                {c}
              </div>
            ))}
          </div>

        </div>

        {/* Bottom */}
        <div
          className="footer-bottom"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ color: colors.muted, fontSize: 12 }}>
            © 2025 Zaiqa Restaurant & Grill. All rights reserved.
          </p>

          <div
            className="footer-links"
            style={{
              display: "flex",
              gap: 24,
            }}
          >
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (l) => (
                <span
                  key={l}
                  className="hover-gold"
                  style={{
                    color: colors.muted,
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  {l}
                </span>
              )
            )}
          </div>
        </div>

      </div>
    </footer>
  );
}