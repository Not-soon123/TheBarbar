// ===== ServiceCard.jsx: one haircut service. Used on the Home page and the Services page =====
import Photo from "./Photo.jsx";
import { CURRENCY } from "../data.js";

function ServiceCard({ design, goTo }) {
  return (
    <article className="service">
      <div className="service-media">
        <Photo src={design.image} alt={design.name} icon={design.icon} />
      </div>
      <div className="service-body">
        <h3>{design.name}</h3>
        <p className="muted">{design.desc}</p>
        <div className="service-meta">
          <span className="price">{design.price} {CURRENCY}</span>
          <span className="duration"><i className="fa-regular fa-clock"></i> {design.minutes} min</span>
        </div>
        {/* Sends the user to the booking page with this service already selected */}
        <button className="btn ghost" onClick={() => goTo("booking", { designId: design.id })}>
          Book this service
        </button>
      </div>
    </article>
  );
}

export default ServiceCard;
