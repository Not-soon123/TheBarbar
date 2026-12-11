// ===== Barbers.jsx: all barbers, with a filter for who is free right now =====
import { useState } from "react";
import { barbers } from "../data.js";
import BarberCard from "../components/BarberCard.jsx";

function Barbers({ goTo }) {
  const [filter, setFilter] = useState("all");   // "all" or "available"
  const availableCount = barbers.filter((b) => b.status === "available").length;
  const shown = filter === "all" ? barbers : barbers.filter((b) => b.status === "available");

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">The Team</p>
          <h1>Our Barbers</h1>
          <p className="muted">Check who is free right now, then book your barber.</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="chips">
            <button className={filter === "all" ? "chip active" : "chip"} onClick={() => setFilter("all")}>
              All barbers ({barbers.length})
            </button>
            <button className={filter === "available" ? "chip active" : "chip"} onClick={() => setFilter("available")}>
              Available now ({availableCount})
            </button>
          </div>
          <div className="barbers">
            {shown.map((barber) => <BarberCard key={barber.id} barber={barber} goTo={goTo} />)}
          </div>
        </div>
      </section>
    </>
  );
}

export default Barbers;
