import { colors } from "./components/colors";
import { PHOTOS } from "./MenueItems";

interface GalleryProps {
  onVideoOpen: () => void;
}

export default function Gallery({ onVideoOpen }: GalleryProps) {
  return (
    <section
      id="gallery"
      className="gallery-section section-pad"
      style={{
        padding: "100px 24px",
        background: `
          radial-gradient(circle at top right, rgba(201,168,76,0.08), transparent 40%),
          radial-gradient(circle at bottom left, rgba(107,26,43,0.25), transparent 50%),
          linear-gradient(180deg,#0E0C0A 0%,#1A0A0E 100%)
        `,
      }}
    >
      <div
        className="gallery-container"
        style={{ maxWidth: 1200, margin: "0 auto" }}
      >
        {/* Heading */}

        <div
          className="gallery-heading"
          style={{ textAlign: "center", marginBottom: 60 }}
        >
          <span className="section-tag">Visual Journey</span>

          <h2
            className="section-title"
            style={{ color: colors.cream }}
          >
            Photos & Videos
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
            A feast for the eyes before the feast on the plate.
          </p>
        </div>

        {/* Gallery */}

        <div className="gallery-grid">
          {PHOTOS.map((p, i) => (
            <div
              key={i}
              className="hover-scale gallery-card"
              style={{
                background: `linear-gradient(135deg, ${p.color}99, ${p.color}44)`,
                aspectRatio: i === 0 || i === 5 ? "1/1.5" : "1/1",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                border: "1px solid rgba(201,168,76,0.1)",
                gridRow: i === 0 || i === 5 ? "span 2" : "span 1",
                fontSize: 52,
                gap: 8,
                borderRadius: 14,
              }}
            >
              {p.emoji}

              <span
                style={{
                  fontSize: 12,
                  letterSpacing: 2,
                  color: "rgba(250,246,240,0.7)",
                  textTransform: "uppercase",
                }}
              >
                {p.label}
              </span>
            </div>
          ))}
        </div>

        {/* Video */}

        <div
          className="gallery-video"
          style={{
            marginTop: 32,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(201,168,76,0.15)",
            padding: 48,
            textAlign: "center",
            borderRadius: 16,
          }}
        >
          <h3
            className="font-display"
            style={{
              color: colors.cream,
              fontSize: 28,
              marginBottom: 16,
            }}
          >
            Behind the Kitchen
          </h3>

          <p
            style={{
              color: colors.muted,
              marginBottom: 28,
            }}
          >
            Watch our chefs craft magic — from raw ingredients to plated perfection.
          </p>

          <button
            className="gallery-video-btn"
            onClick={onVideoOpen}
            style={{
              background: "rgba(201,168,76,0.1)",
              border: "2px solid rgba(201,168,76,0.4)",
              color: colors.gold,
              padding: "20px 40px",
              cursor: "pointer",
              fontSize: 16,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              fontFamily: "'Lato',sans-serif",
            }}
          >
            <span
              style={{
                width: 48,
                height: 48,
                background: colors.gold,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: colors.dark,
                fontSize: 18,
              }}
            >
              ▶
            </span>

            Watch Kitchen Tour Video
          </button>
        </div>
      </div>
    </section>
  );
}