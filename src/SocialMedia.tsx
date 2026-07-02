import { colors } from "./components/colors";

const SOCIAL_ACCOUNTS = [
  { icon: "📸", label: "Instagram", handle: "@zaiqarestaurant", followers: "48K" },
  { icon: "👍", label: "Facebook",  handle: "Zaiqa Restaurant",  followers: "82K" },
  { icon: "🎵", label: "TikTok",    handle: "@zaiqafood",         followers: "120K" },
  { icon: "▶️", label: "YouTube",   handle: "Zaiqa Kitchen",      followers: "15K" },
  { icon: "🐦", label: "Twitter / X", handle: "@zaiqapk",         followers: "22K" },
];

export default function SocialMedia() {
  return (
    <section style={{ padding: "80px 24px", background: colors.dark, borderTop: "1px solid rgba(201,168,76,0.1)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>

        <span className="section-tag">Follow Us</span>
        <h2 className="font-display" style={{ color: colors.cream, fontSize: 36, marginBottom: 12 }}>Stay Connected</h2>
        <div className="gold-line center" />
        <p style={{ color: colors.muted, marginBottom: 40, lineHeight: 1.8 }}>
          Follow us for daily food inspiration, behind-the-scenes moments & exclusive giveaways.
        </p>

        {/* Social Cards */}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
          {SOCIAL_ACCOUNTS.map((s, i) => (
            <div
              key={i}
              className="hover-lift"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", padding: "24px 28px", minWidth: 140, textAlign: "center", cursor: "pointer" }}
            >
              <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontWeight: 700, color: colors.cream, fontSize: 14 }}>{s.label}</div>
              <div style={{ fontSize: 11, color: colors.muted, marginBottom: 4 }}>{s.handle}</div>
              <div style={{ fontSize: 13, color: colors.gold, fontWeight: 700 }}>{s.followers} followers</div>
            </div>
          ))}
        </div>

        {/* Hashtag Banner */}
        <div style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", padding: "24px 32px", display: "inline-block" }}>
          <p className="font-display" style={{ color: colors.cream, fontSize: 18, fontStyle: "italic" }}>
            Share your Zaiqa moments using{" "}
            <span style={{ color: colors.gold }}>#ZaiqaExperience</span> 🍽️
          </p>
        </div>

      </div>
    </section>
  );
}