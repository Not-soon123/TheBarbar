// Fake data used instead of a database. Later, replace with fetch() calls to your backend.
export const CURRENCY = "ETB"; // change to "$" etc. if needed

// status: "available" | "busy" | "off"  (shown as a colored badge)
export const barbers = [
  { id: 1, name: "Abel",   role: "Master barber", specialty: "Classic cuts and fades", status: "available" },
  { id: 2, name: "Dawit",  role: "Senior barber", specialty: "Beard design",           status: "busy" },
  { id: 3, name: "Samuel", role: "Barber",        specialty: "Modern styles",          status: "available" },
  { id: 4, name: "Yonas",  role: "Barber",        specialty: "Kids cuts",              status: "off" },
];

export const statusLabel = { available: "Available now", busy: "With a client", off: "Day off" };

// icon = Font Awesome class, minutes = how long the service takes
export const designs = [
  { id: 1, name: "Classic Taper",       icon: "fa-scissors",   minutes: 30, price: 150, desc: "Short sides, neat natural top." },
  { id: 2, name: "Skin Fade",           icon: "fa-bolt",       minutes: 40, price: 200, desc: "Sharp fade down to the skin." },
  { id: 3, name: "Low Fade + Line-up",  icon: "fa-ruler",      minutes: 45, price: 250, desc: "Soft fade with a crisp hairline." },
  { id: 4, name: "Afro Shape-up",       icon: "fa-circle",     minutes: 35, price: 180, desc: "Clean edges and a rounded shape." },
  { id: 5, name: "Beard Sculpt",        icon: "fa-user-tie",   minutes: 25, price: 120, desc: "Trim, shape and hot-towel finish." },
  { id: 6, name: "Buzz Cut",            icon: "fa-minus",      minutes: 15, price: 100, desc: "One length all over. Fast and tidy." },
];

// Appointment slots offered every day
export const timeSlots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
