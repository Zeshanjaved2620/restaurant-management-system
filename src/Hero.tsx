import { colors } from "./components/colors";
import "./mobile.css"

function clamp(min: number, max: number) {
  return `clamp(${min}px, 3vw, ${max}px)`;
}

interface HeroProps {
  heroLoaded: boolean;
  scrollTo: (id: string) => void;
  onVideoOpen: () => void;
}

export default function Hero({
  heroLoaded,
  scrollTo,
  onVideoOpen,
}: HeroProps) {
  return (

    
    <section
      id="home"
      className="hero-section"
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
  autoPlay
  muted
  loop
  playsInline
  className="hero-video"
>
  <source src="/videos/restaurant.mp4" type="video/mp4" />
</video>

{/* Dark Overlay */}
<div className="hero-overlay"></div>
      {/* Decorative Rings */}
      <div
        className="hero-ring hero-ring-1"
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          border: "1px solid rgba(201,168,76,0.08)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />

      <div
        className="hero-ring hero-ring-2"
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          border: "1px solid rgba(201,168,76,0.04)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />

      {/* Floating Emojis */}
      {["🍛", "🔥", "🫕", "🍢", "🧆", "☕"].map((e, i) => (
        <div
          key={i}
          className="hero-emoji"
          style={{
            position: "absolute",
            fontSize: clamp(28, 40),
            opacity: 0.12,
            top: `${[15, 75, 25, 80, 10, 65][i]}%`,
            left: `${[5, 8, 88, 90, 50, 92][i]}%`,
          }}
        >
          {e}
        </div>
      ))}

      {/* Main Content */}
     <div
  className="hero-content"
  style={{
    position: "relative",
    zIndex: 2,
    width: "100%",
    maxWidth: "900px",
    margin: "0 auto",
    padding: "0 20px",
    textAlign: "center",

    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",

    opacity: heroLoaded ? 1 : 0,
    transition: "opacity 1s ease",
  }}
>
        <span className="section-tag" style={{ fontSize: 12 }}>
          ✦ Est. 2010 · Lahore, Pakistan ✦
        </span>

        <h1
          className="font-display hero-title"
          style={{
            fontSize: "clamp(48px,8vw,100px)",
            fontWeight: 900,
            lineHeight: 1.05,
            color: colors.white,
            marginBottom: 4,
          }}
        >
          ذائقہ
        </h1>

        <h2
          className="font-cinzel hero-subtitle"
          style={{
            fontSize: "clamp(18px,3vw,32px)",
            letterSpacing: 8,
            color: colors.gold,
            fontWeight: 400,
            marginBottom: 28,
          }}
        >
          Z A I Q A
        </h2>

        <p
          className="hero-text"
          style={{
            fontSize: 18,
            color: "rgba(250,246,240,0.75)",
            maxWidth: 560,
            margin: "0 auto 40px",
            lineHeight: 1.8,
            fontWeight: 300,
          }}
        >
          Where centuries of Pakistani culinary tradition meet the theatre of
          fine dining. Every dish tells a story.
        </p>

       {/* Buttons */}
{/* Buttons */}
<div
  className="hero-btns"
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "40px",
  }}
>
  


    {/* Caption */}
    <div
      style={{
        position: "absolute",
        bottom: 10,
        left: 15,
        color: "#fff",
        fontSize: "13px",
        letterSpacing: "2px",
        textTransform: "uppercase",
        background: "rgba(0,0,0,.45)",
        padding: "6px 12px",
        borderRadius: "30px",
      }}
    >
      Restaurant Story
    </div>
  </div>
</div>
        {/* Stats */}
        <div className="hero-stats">
          {[
            ["15+", "Years of Excellence"],
            ["50K+", "Happy Guests"],
            ["120+", "Signature Dishes"],
            ["4.9★", "Average Rating"],
          ].map(([n, l]) => (
            <div key={n} style={{ textAlign: "center" }}>
              <div
                className="font-display"
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: colors.gold,
                }}
              >
                {n}
              </div>

              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 2,
                  color: colors.muted,
                  textTransform: "uppercase",
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      

      {/* Scroll Indicator */}
      <div
        className="hero-scroll"
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 11,
            letterSpacing: 3,
            color: colors.muted,
            marginBottom: 8,
          }}
        >
          SCROLL
        </div>

        <div
          style={{
            width: 1,
            height: 48,
            background: `linear-gradient(${colors.gold}, transparent)`,
            margin: "0 auto",
          }}
        />
      </div>
    </section>
  );
}