import { useState } from "react";
import { colors } from "./components/colors";

export default function NewsletterLoyalty() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [loyaltyForm, setLoyaltyForm] = useState({ name: "", email: "", phone: "", birthday: "" });
  const [loyaltyDone, setLoyaltyDone] = useState(false);

  const handleNewsletter = () => {
    if (newsletterEmail) {
      setNewsletterDone(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterDone(false), 4000);
    }
  };

  const handleLoyalty = () => {
    if (loyaltyForm.name && loyaltyForm.email) {
      setLoyaltyDone(true);
      setTimeout(() => setLoyaltyDone(false), 4000);
      setLoyaltyForm({ name: "", email: "", phone: "", birthday: "" });
    }
  };

  return (
    <section
  id="gallery"
  className="section-pad"
  style={{
    padding: "100px 24px",
    background: `
      radial-gradient(circle at top right, rgba(201,168,76,0.08), transparent 40%),
      radial-gradient(circle at bottom left, rgba(107,26,43,0.25), transparent 50%),
      linear-gradient(180deg, #0E0C0A 0%, #1A0A0E 100%)
    `,
  }}
>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>

          {/* ── Newsletter ── */}
          <div style={{ background: "linear-gradient(135deg, rgba(107,26,43,0.3), rgba(14,12,10,0.8))", border: "1px solid rgba(201,168,76,0.2)", padding: 48 }}>
            <span className="section-tag">Stay Updated</span>
            <h3 className="font-display" style={{ color: colors.cream, fontSize: 32, marginBottom: 8 }}>Newsletter</h3>
            <div className="gold-line" />
            <p style={{ color: colors.muted, lineHeight: 1.8, marginBottom: 28, fontSize: 14 }}>
              Get exclusive recipes, event invites, seasonal menus & special offers delivered to your inbox every week.
            </p>
            {newsletterDone ? (
              <div style={{ background: "rgba(46,139,87,0.2)", border: "1px solid #2E8B57", padding: 20, textAlign: "center" }}>
                <span style={{ color: "#fff", fontSize: 14 }}>🎉 Welcome to the Zaiqa family!</span>
              </div>
            ) : (
              <div style={{ display: "flex" }}>
                <input
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button className="btn-primary" style={{ whiteSpace: "nowrap", padding: "14px 24px" }} onClick={handleNewsletter}>
                  Subscribe
                </button>
              </div>
            )}
            <p style={{ fontSize: 11, color: colors.muted, marginTop: 12 }}>No spam. Unsubscribe anytime.</p>
          </div>

          {/* ── Loyalty Program ── */}
          <div style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.12), rgba(14,12,10,0.8))", border: "1px solid rgba(201,168,76,0.2)", padding: 48 }}>
            <span className="section-tag">Exclusive Members</span>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
              <div className="loyalty-badge">Z</div>
              <h3 className="font-display" style={{ color: colors.cream, fontSize: 32 }}>Zaiqa Royals</h3>
            </div>
            <div className="gold-line" />
            <p style={{ color: colors.muted, lineHeight: 1.8, marginBottom: 16, fontSize: 14 }}>
              Join our loyalty program. Earn Zaiqa Points on every visit. Redeem for free dishes, priority reservations & birthday surprises.
            </p>
            <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
              {["🎁 Birthday Gift", "⭐ Points Rewards", "🔔 Priority Booking", "🎉 VIP Events"].map(b => (
                <span key={b} style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.2)", color: colors.gold, fontSize: 11, padding: "6px 12px" }}>{b}</span>
              ))}
            </div>
            {loyaltyDone ? (
              <div style={{ background: "rgba(46,139,87,0.2)", border: "1px solid #2E8B57", padding: 20, textAlign: "center" }}>
                <span style={{ color: "#fff", fontSize: 14 }}>👑 You're now a Zaiqa Royal! Check your email.</span>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input placeholder="Full Name" value={loyaltyForm.name} onChange={e => setLoyaltyForm(p => ({ ...p, name: e.target.value }))} />
                <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <input placeholder="Email" value={loyaltyForm.email} onChange={e => setLoyaltyForm(p => ({ ...p, email: e.target.value }))} />
                  <input placeholder="Phone" value={loyaltyForm.phone} onChange={e => setLoyaltyForm(p => ({ ...p, phone: e.target.value }))} />
                </div>
                <button className="btn-primary" style={{ width: "100%" }} onClick={handleLoyalty}>
                  Join Zaiqa Royals — Free!
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}