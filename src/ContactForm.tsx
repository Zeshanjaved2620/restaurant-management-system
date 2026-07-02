import { useState } from "react";
import { colors } from "./components/colors";
import "./mobile.css"

export default function ContactForm() {
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [contactDone, setContactDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactDone(true);
    setTimeout(() => setContactDone(false), 4000);
    setContactForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
   <section
  id="contact"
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
      <div style={{ maxWidth: 700, margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title" style={{ color: colors.cream }}>Contact Us</h2>
          <div className="gold-line center" />
        </div>

        {/* Success State */}
        {contactDone ? (
          <div style={{ textAlign: "center", padding: 48, background: "rgba(46,139,87,0.1)", border: "1px solid #2E8B57" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📨</div>
            <h3 className="font-display" style={{ color: colors.cream, fontSize: 24 }}>Message Sent!</h3>
            <p style={{ color: colors.muted, marginTop: 8 }}>We'll get back to you within 24 hours.</p>
          </div>
        ) : (
          <form
            className="contact-form"
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            <div
              className="grid-2 contact-grid"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
            >
              <input
                placeholder="Your Name"
                required
                value={contactForm.name}
                onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
              />

              <input
                placeholder="Email Address"
                type="email"
                required
                value={contactForm.email}
                onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
              />
            </div>

            <input
              placeholder="Subject"
              value={contactForm.subject}
              onChange={e => setContactForm(p => ({ ...p, subject: e.target.value }))}
            />

            <textarea
              rows={5}
              placeholder="Your message..."
              required
              value={contactForm.message}
              onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
              style={{ resize: "vertical" }}
            />

            <button
              type="submit"
              className="btn-primary"
              style={{ width: "100%" }}
            >
              Send Message
            </button>
          </form>
        )}

      </div>
    </section>
  );
}