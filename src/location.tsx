import { colors } from "./components/colors";

export default function Location() {
  return (
    <section
  id="gallery"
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
          <span className="section-tag">Find Us</span>
          <h2 className="section-title" style={{ color: colors.cream }}>Location & Hours</h2>
          <div className="gold-line center" />
        </div>

        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>

          {/* Map Placeholder */}
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)", height: 360, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 48 }}>📍</div>
            <div className="font-display" style={{ color: colors.cream, fontSize: 20 }}>Zaiqa Restaurant</div>
            <p style={{ color: colors.muted, textAlign: "center", lineHeight: 1.8, fontSize: 14 }}>
              27 MM Alam Road, Gulberg III<br />Lahore, Punjab 54000<br />Pakistan
            </p>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <button className="btn-outline" style={{ padding: "10px 20px", fontSize: 11, marginTop: 12 }}>
                Open in Google Maps
              </button>
            </a>
          </div>

          {/* Hours + Contact */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

            {/* Opening Hours */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)", padding: 28 }}>
              <h3 className="font-display" style={{ color: colors.gold, fontSize: 22, marginBottom: 16 }}>Opening Hours</h3>
              {[
                ["Monday – Thursday", "12:00 PM – 11:00 PM"],
                ["Friday", "12:00 PM – 12:30 AM"],
                ["Saturday – Sunday", "11:00 AM – 1:00 AM"],
                ["Public Holidays", "12:00 PM – 11:00 PM"],
              ].map(([d, h]) => (
                <div key={d} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: 14 }}>
                  <span style={{ color: "rgba(250,246,240,0.7)" }}>{d}</span>
                  <span style={{ color: colors.gold, fontWeight: 700 }}>{h}</span>
                </div>
              ))}
            </div>

            {/* Quick Contact */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)", padding: 28 }}>
              <h3 className="font-display" style={{ color: colors.gold, fontSize: 22, marginBottom: 16 }}>Quick Contact</h3>
              {[
                ["📞 Phone", "+92 42 3571 8800"],
                ["📱 WhatsApp", "+92 300 1234567"],
                ["✉️ Email", "hello@zaiqalahore.pk"],
                ["🌐 Website", "www.zaiqalahore.pk"],
              ].map(([l, v]) => (
                <div key={l} style={{ display: "flex", gap: 12, padding: "8px 0", fontSize: 14 }}>
                  <span style={{ color: colors.muted, minWidth: 80 }}>{l}</span>
                  <span style={{ color: colors.cream }}>{v}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}