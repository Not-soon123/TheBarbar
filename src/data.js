// ===== data.js: all the content of the website in one place. Edit the text here, no need to touch the pages. =====
export const CURRENCY = "ETB";

// BUSINESS INFO. Everything marked PLACEHOLDER is NOT real: replace it with your real details.
export const BUSINESS = {
  name: "Gentleman's Barbershop",
  whatsapp: "251000000000",                    // PLACEHOLDER: country code + number, digits only (used for the WhatsApp button)
  phone: "+251 000 000 000",                   // PLACEHOLDER
  email: "hello@your-barbershop.example",      // PLACEHOLDER
  address: "Your street address, Your city",   // PLACEHOLDER
  // PLACEHOLDER social links: put your real page links in "url"
  social: [
    { label: "Instagram", icon: "fa-instagram", url: "#" },
    { label: "Facebook", icon: "fa-facebook-f", url: "#" },
    { label: "TikTok", icon: "fa-tiktok", url: "#" },
  ],
};

// Opening hours shown on the home page (edit to match your real hours)
export const openingHours = [
  ["Monday - Friday", "09:00 - 17:00"],
  ["Saturday", "09:00 - 17:00"],
  ["Sunday", "09:00 - 17:00"],
];

// status: "available" | "busy" | "off"
// photo: put a real photo at this path inside the "public" folder. Until you do, a placeholder is shown.
export const barbers = [
  { id: 1, name: "Abel",   role: "Master Barber", specialty: "Classic cuts and fades", status: "available", photo: "/images/barbers/abel.jpg" },
  { id: 2, name: "Dawit",  role: "Senior Barber", specialty: "Beard design",           status: "busy",      photo: "/images/barbers/dawit.jpg" },
  { id: 3, name: "Samuel", role: "Barber",        specialty: "Modern styles",          status: "available", photo: "/images/barbers/samuel.jpg" },
  { id: 4, name: "Yonas",  role: "Barber",        specialty: "Kids cuts",              status: "off",       photo: "/images/barbers/yonas.jpg" },
];

export const statusLabel = { available: "Available now", busy: "With a client", off: "Day off" };

// image: put a real haircut photo at this path inside "public". icon is used by the placeholder.
export const designs = [
  { id: 1, name: "Classic Taper",      icon: "fa-scissors", minutes: 30, price: 150, desc: "Short sides, neat natural top.",        image: "/images/services/classic-taper.jpg" },
  { id: 2, name: "Skin Fade",          icon: "fa-bolt",     minutes: 40, price: 200, desc: "Sharp fade down to the skin.",          image: "/images/services/skin-fade.jpg" },
  { id: 3, name: "Low Fade + Line-up", icon: "fa-ruler",    minutes: 45, price: 250, desc: "Soft fade with a crisp hairline.",      image: "/images/services/low-fade.jpg" },
  { id: 4, name: "Afro Shape-up",      icon: "fa-circle",   minutes: 35, price: 180, desc: "Clean edges and a rounded shape.",      image: "/images/services/afro-shape-up.jpg" },
  { id: 5, name: "Beard Sculpt",       icon: "fa-user-tie", minutes: 25, price: 120, desc: "Trim, shape and hot-towel finish.",     image: "/images/services/beard-sculpt.jpg" },
  { id: 6, name: "Buzz Cut",           icon: "fa-minus",    minutes: 15, price: 100, desc: "One length all over. Fast and tidy.",   image: "/images/services/buzz-cut.jpg" },
];

// PLACEHOLDER reviews: replace with real customer reviews (with their permission)
export const testimonials = [
  { name: "Customer name", text: "Sample review. Replace this text with a real customer's words." },
  { name: "Customer name", text: "Sample review. Replace this text with a real customer's words." },
  { name: "Customer name", text: "Sample review. Replace this text with a real customer's words." },
];

// Appointment slots offered every day
export const timeSlots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
