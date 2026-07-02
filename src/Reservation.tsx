import { useState } from "react";
import { colors } from "./components/colors";
import "./mobile.css"
interface ReservationProps {
  onReserve: (reservation: any) => void;
}

export default function Reservation({ onReserve }: ReservationProps) {
  const [reservationForm, setReservationForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
  });

  

  const [reservationDone, setReservationDone] = useState(false);
  
  

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    onReserve(reservationForm);
    setReservationDone(true);
    setTimeout(() => setReservationDone(false), 4000);

    setReservationForm({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
      occasion: "",
    });
  };

  return (
    <section
      id="reservation"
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
      <div
        className="reservation-container"
        style={{ maxWidth: 900, margin: "0 auto" }}
      >
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-tag">Book Your Seat</span>

          <h2
            className="section-title"
            style={{ color: colors.cream }}
          >
            Table Reservation
          </h2>

          <div className="gold-line center" />

          <p
            style={{
              color: colors.muted,
              lineHeight: 1.8,
            }}
          >
            Secure your table for an unforgettable dining experience.
          </p>
        </div>

        {reservationDone ? (
          <div
            className="reservation-success"
            style={{
              textAlign: "center",
              padding: 60,
              background: "rgba(46,139,87,0.15)",
              border: "1px solid #2E8B57",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>

            <h3
              className="font-display"
              style={{
                color: colors.cream,
                fontSize: 28,
                marginBottom: 12,
              }}
            >
              Reservation Confirmed!
            </h3>

            <p style={{ color: colors.muted }}>
              We'll send a confirmation to your email. See you soon!
            </p>
          </div>
        ) : (
          <form
            className="reservation-form"
            onSubmit={handleReservation}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(201,168,76,0.15)",
              padding: 48,
            }}
          >
            <div
              className="grid-2 reservation-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
                marginBottom: 20,
              }}
            >
              <input
                placeholder="Your Full Name"
                required
                value={reservationForm.name}
                onChange={(e) =>
                  setReservationForm((p) => ({
                    ...p,
                    name: e.target.value,
                  }))
                }
              />

              <input
                placeholder="Email Address"
                type="email"
                required
                value={reservationForm.email}
                onChange={(e) =>
                  setReservationForm((p) => ({
                    ...p,
                    email: e.target.value,
                  }))
                }
              />

              <input
                placeholder="Phone Number"
                type="tel"
                required
                value={reservationForm.phone}
                onChange={(e) =>
                  setReservationForm((p) => ({
                    ...p,
                    phone: e.target.value,
                  }))
                }
              />

              <select
                value={reservationForm.guests}
                onChange={(e) =>
                  setReservationForm((p) => ({
                    ...p,
                    guests: e.target.value,
                  }))
                }
              >
                {["1","2","3","4","5","6","7","8","9","10","10+"].map((n) => (
                  <option key={n} value={n}>
                    {n} Guest{n !== "1" ? "s" : ""}
                  </option>
                ))}
              </select>

              <input
                type="date"
                required
                value={reservationForm.date}
                onChange={(e) =>
                  setReservationForm((p) => ({
                    ...p,
                    date: e.target.value,
                  }))
                }
                style={{ colorScheme: "dark" }}
              />

              <select
                value={reservationForm.time}
                onChange={(e) =>
                  setReservationForm((p) => ({
                    ...p,
                    time: e.target.value,
                  }))
                }
              >
                <option value="">Select Time</option>

                {[
                  "12:00 PM",
                  "1:00 PM",
                  "2:00 PM",
                  "7:00 PM",
                  "8:00 PM",
                  "9:00 PM",
                  "10:00 PM",
                ].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <select
              style={{ marginBottom: 20 }}
              value={reservationForm.occasion}
              onChange={(e) =>
                setReservationForm((p) => ({
                  ...p,
                  occasion: e.target.value,
                }))
              }
            >
              <option value="">Special Occasion (optional)</option>
              <option>Birthday Celebration 🎂</option>
              <option>Anniversary 💍</option>
              <option>Business Dinner 💼</option>
              <option>Family Gathering 👨‍👩‍👧</option>
              <option>Proposal 💑</option>
              <option>Other</option>
            </select>

            <button
              type="submit"
              className="btn-primary reservation-btn"
              style={{
                width: "100%",
                fontSize: 13,
              }}
            >
              Confirm Reservation
            </button>

            <p
              style={{
                color: colors.muted,
                fontSize: 12,
                textAlign: "center",
                marginTop: 16,
              }}
            >
              We'll confirm within 30 minutes · Cancellation up to 2 hours
              before
            </p>
          </form>
        )}
      </div>
    </section>
  );
}