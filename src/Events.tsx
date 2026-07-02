import { colors } from "./components/colors";
import { EVENTS } from "./MenueItems";
import "./mobile.css"

interface EventsProps {
  scrollTo: (id: string) => void;
}

export default function Events({ scrollTo }: EventsProps) {
  return (
    <section
      id="events"
      className="events-section section-pad"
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


      
      <div
        className="events-container"
        style={{ maxWidth: 1200, margin: "0 auto" }}
      >
        {/* Heading */}

        <div
          className="events-heading"
          style={{ textAlign: "center", marginBottom: 60 }}
        >
          <span className="section-tag">Coming Up</span>

          <h2
            className="section-title"
            style={{ color: colors.cream }}
          >
            Events & Happenings
          </h2>

          <div className="gold-line center" />
        </div>

        {/* Events */}

        <div className="events-grid">
          {EVENTS.map((ev, i) => (
            <div
              key={i}
              className="hover-lift event-card"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(201,168,76,0.12)",
                overflow: "hidden",
                borderRadius: 16,
              }}
            >
              {/* Banner */}

              <div
                className="event-banner"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(107,26,43,0.6), rgba(14,12,10,0.8))",
                  height: 120,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 56,
                  borderBottom: "1px solid rgba(201,168,76,0.12)",
                }}
              >
                {ev.img}
              </div>

              {/* Info */}

              <div
                className="event-content"
                style={{ padding: 28 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                    flexWrap: "wrap",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      color: colors.gold,
                      letterSpacing: 2,
                      textTransform: "uppercase",
                    }}
                  >
                    {ev.date}
                  </span>

                  <span
                    className="badge"
                    style={{
                      background: "rgba(107,26,43,0.4)",
                      color: "#E5C96E",
                      border: "1px solid rgba(201,168,76,0.2)",
                    }}
                  >
                    {ev.seats}
                  </span>
                </div>

                <h3
                  className="font-display"
                  style={{
                    color: colors.cream,
                    fontSize: 20,
                    marginBottom: 10,
                  }}
                >
                  {ev.title}
                </h3>

                <p
                  style={{
                    color: colors.muted,
                    fontSize: 14,
                    lineHeight: 1.7,
                    marginBottom: 20,
                  }}
                >
                  {ev.desc}
                </p>

                <button
                  className="btn-outline"
                  style={{
                    padding: "10px 20px",
                    fontSize: 11,
                  }}
                  onClick={() => scrollTo("reservation")}
                >
                  Reserve Spot
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}