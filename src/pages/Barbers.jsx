// ===== Barbers.jsx: shows every barber and whether they are free =====
import { barbers, statusLabel } from "../data.js"; // the fake data lives in data.js

function Barbers({ goTo }) {
  return (
    <section className="page">
      <h2>Our barbers</h2>
      <p className="muted">Check who is free right now, then book your barber.</p>

      {/* "cards" is a CSS grid. Each barber becomes one card. */}
      <div className="cards">
        {/* .map() loops over the array and returns one card for each barber */}
        {barbers.map((barber) => (
          // "key" helps React tell the cards apart. It must be unique.
          <article className="glass card" key={barber.id}>
            {/* barber.name[0] is the first letter of the name */}
            <div className="avatar">{barber.name[0]}</div>
            <h3>{barber.name}</h3>
            <p className="muted">{barber.role} - {barber.specialty}</p>

            {/* The status text ("available") is also used as a CSS class to pick the badge color */}
            <span className={"badge " + barber.status}>{statusLabel[barber.status]}</span>

            {/* disabled = the button can't be clicked (barber has a day off) */}
            <button
              className="btn small"
              disabled={barber.status === "off"}
              onClick={() => goTo("booking", { barberId: barber.id })}
            >
              Book {barber.name}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Barbers;
