// ===== Home.jsx: the landing page. Each <section> below is one block of the page, top to bottom. =====
import { barbers, designs, timeSlots, BUSINESS, openingHours, testimonials, CURRENCY } from "../data.js";
import Photo from "../components/Photo.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import BarberCard from "../components/BarberCard.jsx";

function Home({ goTo }) {
  const featured = designs.slice(0, 3);                                  // the first 3 services
  const cheapest = Math.min(...designs.map((d) => d.price));             // lowest price, calculated from the data
  const hours = timeSlots[0] + " - " + timeSlots[timeSlots.length - 1];  // "09:00 - 17:00"

  return (
    <>
      {/* 1. HERO: big photo with a dark layer on top so the text is readable (see .hero in index.css) */}
      <header className="hero">
        <div className="wrap hero-content">
          <p className="eyebrow">{BUSINESS.name}</p>
          <h1>Precision Cuts.<br />Timeless Style.</h1>
          <p className="hero-text">
            Classic cuts, sharp fades and careful beard work from professional barbers.
            Choose your barber, pick your style and book your time online.
          </p>
          <div className="hero-actions">
            <button className="btn large" onClick={() => goTo("booking")}>Book an Appointment</button>
            <button className="btn large ghost" onClick={() => goTo("designs")}>Explore Our Services</button>
          </div>
        </div>
      </header>

      {/* 2. HIGHLIGHTS: 4 facts, numbers come from data.js */}
      <section className="highlights">
        <div className="wrap highlights-grid">
          <div><strong>{barbers.length}</strong><span>Professional barbers</span></div>
          <div><strong>{designs.length}</strong><span>Signature services</span></div>
          <div><strong>{hours}</strong><span>Open every day</span></div>
          <div><strong>{cheapest} {CURRENCY}</strong><span>Prices from</span></div>
        </div>
      </section>

      {/* 3. INTRODUCTION: text on the left, photo on the right */}
      <section className="section">
        <div className="wrap about">
          <div>
            <p className="eyebrow">Welcome</p>
            <h2>A traditional barbershop, made easy to book</h2>
            <div className="rule"></div>
            <p className="muted">
              Every visit starts with a conversation and ends with a sharp, clean finish.
              Our barbers take the time to understand the style you want, and you can reserve your seat
              online whenever it suits you.
            </p>
            <ul className="checklist">
              <li><i className="fa-solid fa-check"></i> Choose your own barber</li>
              <li><i className="fa-solid fa-check"></i> Clear prices in {CURRENCY}</li>
              <li><i className="fa-solid fa-check"></i> Book and cancel online</li>
            </ul>
          </div>
          {/* The same hero photo, cropped to show the shop's wall (object-position picks the visible part) */}
          <div className="about-media">
            <Photo src="/hero.jpg" alt="Inside the barbershop" position="88% 30%" />
          </div>
        </div>
      </section>

      {/* 4. FEATURED SERVICES */}
      <section className="section alt">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Signature cuts</h2>
            <div className="rule"></div>
          </div>
          <div className="services">
            {featured.map((design) => <ServiceCard key={design.id} design={design} goTo={goTo} />)}
          </div>
          <p className="section-link">
            <button className="text-link" onClick={() => goTo("designs")}>View all services <i className="fa-solid fa-arrow-right"></i></button>
          </p>
        </div>
      </section>

      {/* 5. BARBERS */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">The Team</p>
            <h2>Meet our barbers</h2>
            <div className="rule"></div>
          </div>
          <div className="barbers">
            {barbers.map((barber) => <BarberCard key={barber.id} barber={barber} goTo={goTo} />)}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS (placeholders: edit them in data.js) */}
      <section className="section alt">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Reviews</p>
            <h2>What our clients say</h2>
            <div className="rule"></div>
          </div>
          <div className="testimonials">
            {testimonials.map((t, index) => (
              <figure className="quote" key={index}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote>{t.text}</blockquote>
                <figcaption>{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. VISIT US: hours, contact and a map placeholder in 3 columns */}
      <section className="section">
        <div className="wrap visit">
          <div>
            <h3>Opening hours</h3>
            <table className="hours">
              <tbody>
                {openingHours.map(([day, time]) => (
                  <tr key={day}><td>{day}</td><td>{time}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3>Contact</h3>
            <ul className="contact-list">
              <li><i className="fa-solid fa-location-dot"></i> {BUSINESS.address}</li>
              <li><i className="fa-solid fa-phone"></i> {BUSINESS.phone}</li>
              <li><i className="fa-regular fa-envelope"></i> {BUSINESS.email}</li>
            </ul>
          </div>
          {/* Replace this box with a Google Maps <iframe> (Google Maps > Share > Embed a map) */}
          <div className="map-placeholder" role="img" aria-label="Map placeholder">
            <i className="fa-solid fa-map-location-dot"></i>
            <span>Google Maps location</span>
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section className="cta">
        <div className="wrap">
          <h2>Ready for your next cut?</h2>
          <p className="muted">Pick your barber, choose your style and reserve your time in a few taps.</p>
          <button className="btn large" onClick={() => goTo("booking")}>Book an Appointment</button>
        </div>
      </section>
    </>
  );
}

export default Home;
