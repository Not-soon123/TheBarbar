// ===== Home.jsx: landing page. A component is just a function that returns HTML-like code (JSX). =====
// "{ goTo }" pulls the goTo function out of the props that App.jsx gave us.
function Home({ goTo }) {
  return (
    <div>
      <header className="hero">
        <p className="hero-sub">Welcome to</p>
        <h1>The Gentleman's <span className="gold">Barbershop</span></h1>
        <p className="hero-text">Classic cuts. Modern style. Book your appointment with our professional barbers.</p>
        <button className="btn" onClick={() => goTo("booking")}>
          Book now <i className="fa-regular fa-calendar-check"></i>
        </button>
      </header>

      {/* "bento" = a CSS grid of tiles. The layout rules are in index.css */}
      <section className="bento">
        <div className="glass tile tile-wide">
          <i className="fa-solid fa-user-tie"></i>
          <h3>Professional barbers</h3>
          <p>Skilled and experienced barbers, ready when you are.</p>
        </div>
        <div className="glass tile">
          <i className="fa-solid fa-gem"></i>
          <h3>Premium service</h3>
          <p>Top quality products.</p>
        </div>
        <div className="glass tile">
          <i className="fa-solid fa-calendar-days"></i>
          <h3>Easy booking</h3>
          <p>Book a seat in minutes.</p>
        </div>
        <div className="glass tile tile-wide">
          <i className="fa-solid fa-clock"></i>
          <h3>Open every day</h3>
          <p>Appointments from 09:00 to 17:00. See which barbers are free right now.</p>
          <button className="btn small" onClick={() => goTo("barbers")}>Meet the barbers</button>
        </div>
      </section>
    </div>
  );
}

export default Home;
