// ===== BarberCard.jsx: one barber profile. Used on the Home page and the Barbers page =====
import Photo from "./Photo.jsx";
import { statusLabel } from "../data.js";

function BarberCard({ barber, goTo }) {
  return (
    <article className="barber">
      <div className="barber-media">
        {/* label = first letter of the name, shown until a real photo is added */}
        <Photo src={barber.photo} alt={"Portrait of " + barber.name} label={barber.name[0]} position="center top" />
      </div>
      <div className="barber-body">
        <h3>{barber.name}</h3>
        <p className="role">{barber.role}</p>
        <p className="muted">{barber.specialty}</p>
        {/* The status word ("available") is also a CSS class that sets the dot color */}
        <span className={"status " + barber.status}>{statusLabel[barber.status]}</span>
        <button className="btn ghost" disabled={barber.status === "off"}
          onClick={() => goTo("booking", { barberId: barber.id })}>
          Book {barber.name}
        </button>
      </div>
    </article>
  );
}

export default BarberCard;
