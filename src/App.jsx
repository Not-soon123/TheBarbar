// ===== App.jsx: the "main" component. It holds the data shared by every page. =====
import { useState, useEffect, useRef } from "react";
import Home from "./pages/Home.jsx";
import Barbers from "./pages/Barbers.jsx";
import Designs from "./pages/Designs.jsx";
import Booking from "./pages/Booking.jsx";
import Auth from "./pages/Auth.jsx";
import { BUSINESS } from "./data.js";

// Reads a saved value from the browser's storage. If nothing is saved yet, use the fallback.
function readFromStorage(key, fallback) {
  const saved = localStorage.getItem(key);
  if (saved === null) {
    return fallback;
  }
  return JSON.parse(saved); // storage keeps text, so we turn it back into an object/array
}

function App() {
  // useState(startValue) gives us [value, functionToChangeIt].
  // When we change a value, React redraws the screen automatically.
  const [page, setPage] = useState("home");                                     // which page is visible
  const [user, setUser] = useState(readFromStorage("user", null));              // logged-in user (or null)
  const [bookings, setBookings] = useState(readFromStorage("bookings", []));    // all appointments
  const [choice, setChoice] = useState({ barberId: "", designId: "" });         // what the user picked so far
  const [menuOpen, setMenuOpen] = useState(false);                              // is the mobile menu open? (true/false)

  // useEffect runs code AFTER the screen updates. Here: save to storage every time the value changes.
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]); // [user] means "only run when user changes"

  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  // Changes the visible page. "newChoice" is optional: it pre-fills the booking form.
  function goTo(newPage, newChoice) {
    if (newChoice) {
      setChoice({ ...choice, ...newChoice }); // "..." copies the old values, then newChoice overwrites some
    }
    setPage(newPage);
    setMenuOpen(false);    // close the mobile menu after a link is tapped
    window.scrollTo(0, 0); // jump back to the top of the page
  }

  function logout() {
    setUser(null);
    goTo("home");
  }

  // ===== SWIPE TO OPEN / CLOSE THE MENU (touch screens only) =====
  // useRef is like useState, but changing it does NOT redraw the screen.
  // It is perfect for a value we only need to remember for a moment (where the finger started).
  const touchStart = useRef({ x: 0, y: 0 });

  // Runs when a finger touches the screen: remember where it started.
  function handleTouchStart(event) {
    const touch = event.touches[0];                       // the first finger
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  // Runs when the finger lifts off: compare the end position with the start position.
  function handleTouchEnd(event) {
    // Ignore swipes on form fields and on the sideways-scrolling lists (barbers and services)
    if (event.target.closest("input, select, textarea, .services, .barbers")) {
      return;
    }
    const touch = event.changedTouches[0];                // the finger that just lifted
    const moveX = touch.clientX - touchStart.current.x;   // negative = moved left, positive = moved right
    const moveY = touch.clientY - touchStart.current.y;   // negative = moved up,   positive = moved down

    // Count it as a swipe only if it was long enough (60px) and more sideways than up/down.
    // Math.abs() removes the minus sign, so we can compare sizes.
    const isSideSwipe = Math.abs(moveX) > 60 && Math.abs(moveX) > Math.abs(moveY) * 1.5;
    if (!isSideSwipe) {
      return; // it was a normal scroll or a tap, so do nothing
    }

    if (moveX < 0) {
      setMenuOpen(true);   // swiped LEFT  -> the drawer slides in from the right
    } else {
      setMenuOpen(false);  // swiped RIGHT -> the drawer slides away
    }
  }

  // In JSX, {condition && <Thing />} shows <Thing /> only when the condition is true.
  return (
    <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <header className="header">
        {/* header-inner = logo | links | buttons. When menuOpen is true it also gets the class "open" (used on phones). */}
        <div className={menuOpen ? "header-inner wrap open" : "header-inner wrap"}>
          {/* BRAND: scissors icon + two-line wordmark (click to go home) */}
          <button className="brand" onClick={() => goTo("home")} aria-label="Gentleman's Barbershop, home">
            <span className="brand-icon"><i className="fa-solid fa-scissors"></i></span>
            <span className="brand-text">
              <span className="brand-name">Gentleman's</span>
              <span className="brand-sub">Barbershop</span>
            </span>
          </button>

          {/* Hamburger button: only visible on phones and tablets */}
          <button className="menu-toggle" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
          </button>

          {/* Layer behind the drawer on phones. Tapping it closes the menu. */}
          <div className="backdrop" onClick={() => setMenuOpen(false)}></div>

          {/* drawer = links + buttons. Desktop: invisible wrapper. Phones: a panel sliding in from the right. */}
          <div className="drawer">
            <nav className="menu">
              <button className={page === "home" ? "active" : ""} onClick={() => goTo("home")}>Home</button>
              <button className={page === "barbers" ? "active" : ""} onClick={() => goTo("barbers")}>Barbers</button>
              <button className={page === "designs" ? "active" : ""} onClick={() => goTo("designs")}>Services</button>
            </nav>

            <div className="header-actions">
              {user ? (
                <>
                  <span className="user-name"><i className="fa-regular fa-user"></i> {user.name}</span>
                  <button className="btn ghost small" onClick={logout}>Log out</button>
                </>
              ) : (
                <>
                  <button className="btn ghost small" onClick={() => goTo("login")}>Log in</button>
                  <button className="btn ghost small" onClick={() => goTo("signup")}>Sign up</button>
                </>
              )}
              {/* The booking button is solid bronze so it stands out */}
              <button className="btn small" onClick={() => goTo("booking")}>Book Now</button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {page === "home" && <Home goTo={goTo} />}
        {page === "barbers" && <Barbers goTo={goTo} />}
        {page === "designs" && <Designs goTo={goTo} />}
        {page === "booking" && (
          <Booking user={user} goTo={goTo} bookings={bookings} setBookings={setBookings} choice={choice} />
        )}
        {(page === "login" || page === "signup") && (
          <Auth
            mode={page}
            goTo={goTo}
            onSuccess={(loggedInUser) => { setUser(loggedInUser); goTo("booking"); }}
          />
        )}
      </main>

      {/* FOOTER on every page */}
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-brand">{BUSINESS.name}</p>
            <p className="muted">Precision cuts. Timeless style.</p>
            {/* Social links are placeholders: put the real links in data.js */}
            <div className="social">
              {BUSINESS.social.map((s) => (
                <a key={s.label} href={s.url} aria-label={s.label} target="_blank" rel="noreferrer">
                  <i className={"fa-brands " + s.icon}></i>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <button className="footer-link" onClick={() => goTo("barbers")}>Barbers</button>
            <button className="footer-link" onClick={() => goTo("designs")}>Services</button>
            <button className="footer-link" onClick={() => goTo("booking")}>Book an appointment</button>
          </div>
          <div>
            <h4>Contact</h4>
            <p className="muted">{BUSINESS.address}</p>
            <p className="muted">{BUSINESS.phone}</p>
            <p className="muted">{BUSINESS.email}</p>
          </div>
        </div>
        <p className="wrap copyright">&copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
      </footer>

      {/* WhatsApp button, fixed in the corner. The number is a placeholder in data.js */}
      {/* Hidden on the booking and login pages so it never covers a form button */}
      {page !== "booking" && page !== "login" && page !== "signup" && (
        <a className="whatsapp" href={"https://wa.me/" + BUSINESS.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <i className="fa-brands fa-whatsapp"></i>
        </a>
      )}
    </div>
  );
}

export default App;
