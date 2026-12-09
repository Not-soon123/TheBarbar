// ===== Designs.jsx: the list of haircut designs people can choose =====
import { designs, CURRENCY } from "../data.js";

function Designs({ goTo }) {
  return (
    <section className="page">
      <h2>Available designs</h2>
      <p className="muted">Choose a style first, then pick your barber and time.</p>

      <div className="cards">
        {designs.map((design) => (
          <article className="glass card" key={design.id}>
            <i className={"fa-solid " + design.icon + " icon-box"}></i>
            <h3>{design.name}</h3>
            <p className="muted">{design.desc}</p>
            <p>
              <strong className="gold">{design.price} {CURRENCY}</strong> - {design.minutes} min
            </p>
            {/* Sends the user to the booking page with this design already selected */}
            <button className="btn small" onClick={() => goTo("booking", { designId: design.id })}>
              Choose this design
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Designs;
