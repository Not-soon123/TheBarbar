// ===== Booking.jsx: the booking form (left) and your appointments (right) =====
import { useState } from "react";
import { barbers, designs, timeSlots, statusLabel, CURRENCY } from "../data.js";

function Booking({ user, goTo, bookings, setBookings, choice }) {
  // Start with the barber/design chosen on the other pages (or empty).
  const [barberId, setBarberId] = useState(choice.barberId);
  const [designId, setDesignId] = useState(choice.designId);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const today = new Date().toISOString().slice(0, 10); // "2026-12-09" style text, stops past dates

  // Only logged-in users can book. "return" ends the function early.
  if (user === null) {
    return (
      <section className="page narrow">
        <h2>Log in to book</h2>
        <p className="muted">You need an account so we can save your appointments.</p>
        <div className="button-row">
          <button className="btn" onClick={() => goTo("login")}>Log in</button>
          <button className="btn ghost" onClick={() => goTo("signup")}>Sign up</button>
        </div>
      </section>
    );
  }

  // A time is "taken" if this barber already has a booking on this date at this time.
  function isTaken(slot) {
    return bookings.some(
      (b) => String(b.barberId) === String(barberId) && b.date === date && b.time === slot
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newBooking = {
      id: Date.now(), // the current time in milliseconds works as a unique id
      userEmail: user.email,
      barberId: barberId,
      designId: designId,
      date: date,
      time: time,
    };
    setBookings([...bookings, newBooking]); // new array = old bookings + the new one
    setTime("");
    setMessage("Booked! You can see it on the right.");
  }

  function cancelBooking(id) {
    // filter keeps only the bookings whose id is NOT the one we cancel
    setBookings(bookings.filter((b) => b.id !== id));
  }

  // The design the user picked (or undefined if none yet). Used for the price summary below.
  const selectedDesign = designs.find((d) => String(d.id) === String(designId));

  // Only show this user's bookings
  const myBookings = bookings.filter((b) => b.userEmail === user.email);

  // Find a barber/design by id so we can show its name
  function nameOf(list, id) {
    const item = list.find((x) => String(x.id) === String(id));
    return item ? item.name : "?";
  }

  return (
    <section className="page">
      <h2>Book an appointment</h2>

      {/* booking-layout = a 2-column CSS grid (form | appointments) */}
      <div className="booking-layout">
        <form className="form" onSubmit={handleSubmit}>
          <label>Barber
            <select value={barberId} onChange={(e) => { setBarberId(e.target.value); setMessage(""); }} required>
              <option value="">Select a barber</option>
              {barbers.map((b) => (
                // Barbers on a day off can't be picked
                <option key={b.id} value={b.id} disabled={b.status === "off"}>
                  {b.name} ({statusLabel[b.status]})
                </option>
              ))}
            </select>
          </label>

          <label>Design
            <select value={designId} onChange={(e) => setDesignId(e.target.value)} required>
              <option value="">Select a design</option>
              {designs.map((d) => (
                <option key={d.id} value={d.id}>{d.name} - {d.price} {CURRENCY}</option>
              ))}
            </select>
          </label>

          <label>Date
            <input type="date" min={today} value={date} onChange={(e) => { setDate(e.target.value); setTime(""); }} required />
          </label>

          {/* Time buttons appear once a barber and a date are chosen */}
          {barberId && date && (
            <div>
              <p className="muted">Time</p>
              {/* Legend: explains the three states of a time button */}
              <div className="legend">
                <span><i className="dot free"></i> Available</span>
                <span><i className="dot chosen"></i> Selected</span>
                <span><i className="dot taken"></i> Unavailable</span>
              </div>
              <div className="slots">
                {timeSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    disabled={isTaken(slot)}
                    className={time === slot ? "slot selected" : "slot"}
                    onClick={() => setTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price summary: only shows after a design is chosen ("&&" = show only if true) */}
          {selectedDesign && (
            <div className="summary">
              <span>{selectedDesign.name} - {selectedDesign.minutes} min</span>
              <strong>{selectedDesign.price} {CURRENCY}</strong>
            </div>
          )}

          <button className="btn" type="submit" disabled={time === ""}>Confirm booking</button>
          {message && <p className="success">{message}</p>}
        </form>

        <div className="appointments">
          <h3>Your appointments</h3>
          {myBookings.length === 0 && <p className="muted">Nothing booked yet.</p>}
          {myBookings.map((b) => (
            <div className="appointment" key={b.id}>
              <div>
                <strong>{nameOf(designs, b.designId)}</strong> with {nameOf(barbers, b.barberId)}
                <p className="muted">{b.date} at {b.time}</p>
              </div>
              <button className="btn ghost small" onClick={() => cancelBooking(b.id)}>Cancel</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Booking;
