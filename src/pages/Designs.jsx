// ===== Designs.jsx: the service catalogue (photo, name, description, price, duration) =====
import { designs } from "../data.js";
import ServiceCard from "../components/ServiceCard.jsx";

function Designs({ goTo }) {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1>Haircuts &amp; Services</h1>
          <p className="muted">Choose a style first, then pick your barber and time.</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="services">
            {designs.map((design) => <ServiceCard key={design.id} design={design} goTo={goTo} />)}
          </div>
        </div>
      </section>
    </>
  );
}

export default Designs;
