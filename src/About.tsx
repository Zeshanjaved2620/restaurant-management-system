import { colors } from "./components/colors";

export default function AboutUs() {
  return (
     <section
      id="about"
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `radial-gradient(ellipse at 60% 40%, rgba(107,26,43,0.55) 0%, transparent 60%),
                     radial-gradient(ellipse at 20% 80%, rgba(201,168,76,0.15) 0%, transparent 50%),
                     linear-gradient(180deg, #0E0C0A 0%, #1a0a0e 50%, #0E0C0A 100%)`,
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>

          {/* Text Side */}
          <div>
            <span className="section-tag">Our Story</span>
            <h2 className="section-title" style={{ color: colors.cream, marginBottom: 20 }}>
              Rooted in Tradition,<br />
              <em style={{ color: colors.gold }}>Crafted with Love</em>
            </h2>
            <div className="gold-line" />
            <p style={{ color: "rgba(250,246,240,0.75)", lineHeight: 1.9, marginBottom: 20 }}>
              Zaiqa was born in 2010 from a grandmother's kitchen in old Lahore. Chef Tariq Mahmood, inspired by his Dadi's legendary Karahi and his travels across Pakistan's culinary heartlands, opened these doors with one simple mission: serve food that makes people feel at home.
            </p>
            <p style={{ color: "rgba(250,246,240,0.75)", lineHeight: 1.9, marginBottom: 32 }}>
              Today, Zaiqa is Lahore's most beloved fine-dining destination — where 15-year-old family recipes meet world-class presentation. Every spice is sourced from Khari Baoli, every recipe tested 100 times before it earns a place on our menu.
            </p>

            {/* Team */}
            <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
              {[
                ["Chef Tariq Mahmood", "Head Chef & Founder"],
                ["Anum Tariq", "Pastry & Desserts"],
                ["Raza Ali", "Tandoor Specialist"],
              ].map(([n, r]) => (
                <div key={n}>
                  <div style={{ width: 52, height: 52, background: "rgba(201,168,76,0.15)", border: "2px solid rgba(201,168,76,0.3)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 8 }}>👨‍🍳</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: colors.cream }}>{n}</div>
                  <div style={{ fontSize: 12, color: colors.muted }}>{r}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div style={{ position: "relative" }}>
            <div style={{ background: "linear-gradient(135deg, rgba(107,26,43,0.6), rgba(201,168,76,0.2))", height: 480, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, border: "1px solid rgba(201,168,76,0.15)" }}>
              🫕
            </div>
            <div style={{ position: "absolute", bottom: -20, right: -20, background: colors.gold, color: colors.dark, padding: "20px 24px", fontWeight: 900, fontFamily: "'Playfair Display', serif" }}>
              <div style={{ fontSize: 36, lineHeight: 1 }}>15</div>
              <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>Years of<br />Excellence</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}