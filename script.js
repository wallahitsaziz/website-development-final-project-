/* =========================================================
   Gentleman The Barbershop - script.js
   1. Content data (edit text, prices and names here)
   2. Rendering helpers
   3. Page navigation (hash based)
   4. Back-to-top button
   5. Booking forms
   ========================================================= */

/* ---------- 1. DATA ---------- */
const badges = [
  { img: "assets/media_19.jpg", label: "Facial Hair" },
  { img: "assets/media_20.jpg",      label: "Facial" },
  { img: "assets/media_21.jpg",    label: "Grooming" },
  { img: "assets/media_22.jpg",     label: "Massage" },
  { img: "assets/media_23.jpg",    label: "Hair Spa" },
  { img: "assets/media_24.jpg",   label: "Feet Care" }
];

const serviceGroups = [
  {
    title: "Facial Hair Grooming",
    img: "assets/media_25.jpg", pos: "50% 38%",
    bg: "linear-gradient(160deg,#6b3f26,#d8b48a)",
    rows: [
      ["Crown Shave", "45 min", 2000],
      ["Gentleman Shave", "30 min", 1600],
      ["Beard Styling", "45 min", 1400],
      ["Moustache Trim", "15 min", 350],
      ["Waxing: Ears / Nose / Cheek / Forehead", "15 min", 600],
      ["Threading: Ears / Eyebrows / Cheeks", "15 min", 350],
      ["Neck Wax", "20 min", 1000]
    ]
  },
  {
    title: "Hair Treatment",
    img: "assets/media_26.jpg", pos: "65% 40%",
    bg: "linear-gradient(160deg,#3d2a22,#b98a63)",
    rows: [
      ["Crown Haircut", "60 min", 2400],
      ["Gentleman Haircut", "45 min", 1800],
      ["Head Shave", "30 min", 1400],
      ["First Haircut - Mundan", "45 min", 2100],
      ["Kids Haircut (Below 12 Years)", "30 min", 1400],
      ["Hair Colour Global", "75 min", 3200],
      ["Colour - Side Locks / Moustache / Beard", "30 min", 1600],
      ["Hair Spa", "35 min", 2800],
      ["Beard Spa", "30 min", 1800]
    ]
  },
  {
    title: "Hand and Feet Care",
    img: "assets/media_27.jpg", pos: "50% 45%",
    bg: "linear-gradient(160deg,#4a3328,#c79b72)",
    rows: [
      ["Crown Manicure", "60 min", 1800],
      ["Crown Pedicure", "60 min", 2200],
      ["Gentleman Manicure", "45 min", 1500],
      ["Gentleman Pedicure", "45 min", 1900],
      ["Express Manicure", "30 min", 1100],
      ["Express Pedicure", "30 min", 1500]
    ]
  },
  {
    title: "Massages",
    img: "assets/media_28.jpg", pos: "50% 60%",
    bg: "linear-gradient(160deg,#2c1f1a,#8d6445)",
    rows: [
      ["Head Massage", "30 min", 1600],
      ["Face Massage", "30 min", 1600],
      ["Hand Massage", "30 min", 1600],
      ["Foot Massage", "30 min", 1600]
    ]
  },
  {
    title: "Facials",
    img: "assets/media_29.jpg", pos: "45% 40%",
    bg: "linear-gradient(160deg,#a47a58,#efd9bf)",
    rows: [
      ["Crown Facial: Purifying / Whitening / Moisturizing", "60 min", 5500],
      ["Clean Up", "35 min", 3500],
      ["Peel Off Mask", "30 min", 2200],
      ["Face D-Tan", "30 min", 1600]
    ]
  }
];

const facilities = ["Cold Aerated Beverages", "Tea & Coffee", "WIFI", "Tablet", "Nails Cut & File"];

const membership = {
  head: ["Type", "Crown Membership Privileges", "Gentleman Membership Privileges"],
  rows: [
    ["Price", "\u20B992000/- (inclusive of taxes)", "\u20B975000/- (inclusive of taxes)"],
    ["Validity", "12 months", "12 months"],
    ["Days", "All days", "Monday to Friday"],
    ["Services count", "Unlimited services", "Unlimited services"],
    ["Services in menu", "32+ services", "32+ services"],
    ["Other benefits", "7 experiential gift vouchers for your loved ones", "5 experiential gift vouchers for your loved ones"],
    ["Discount on product purchase", "10% discount on every purchase of product", "10% discount on every purchase of product"],
    ["Referral benefits", "15 days extension on every membership referral", "15 days extension on every membership referral"]
  ]
};

const giftCards = {
  head: ["Gift Card Type", "Rate", "Services Worth", "Services", "Services Days", "Valid For", "Validity"],
  rows: [
    ["Platinum", "\u20B950000/-", "\u20B975000/-", "All services", "All days", "Friends & Family", "One year"],
    ["Diamond", "\u20B935000/-", "\u20B950000/-", "All services", "All days", "Friends & Family", "One year"],
    ["Gold", "\u20B925000/-", "\u20B935000/-", "All services", "All days", "Friends & Family", "One year"],
    ["Silver", "\u20B915000/-", "\u20B920000/-", "All services", "All days", "Friends & Family", "One year"],
    ["All services", "\u20B915000/-", "\u20B921000/-", "Special designed menu", "All days", "Only groom", "One month"]
  ]
};

const testimonials = [
  { name: "zizi",   text: "\"The experience here is unmatched. The attention to detail, the ambience and the professional staff make it my go-to place for grooming every month!\"" },
  { name: "Aafi Ur Rahman",   text: "\"Loved the classic shave and haircut! It felt like a perfect blend of tradition and luxury. The barbers really know their craft. Highly recommended.\"" },
  { name: "Sharky", text: "\"A true gentleman's space! The interiors are elegant, the service is premium, and I always walk out feeling fresh and confident. 5 stars!\"" }
];

const team = [
  { heading: "", people: [
      { name: "Manager Name", role: "Sr. Store Manager",        img: "assets/media_30.jpg" },
      { name: "Manager Name", role: "Assistant Store Manager",  img: "assets/media_31.jpg" } ] },
  { heading: "Hair & Skin Artist", people: [
      { name: "Rizwan",        img: "assets/media_32.jpg" },
      { name: "Azharuddin",    img: "assets/media_33.jpg" },
      { name: "Shahrukh Khan", img: "assets/media_34.jpg" },
      { name: "Artist 1",      img: "assets/media_35.jpg" },
      { name: "Artist 2",      img: "assets/media_36.jpg" },
      { name: "Artist 3",      img: "assets/media_37.jpg" },
      { name: "Artist 4",      img: "assets/media_38.jpg" },
      { name: "Artist 5",      img: "assets/media_39.jpg" },
      { name: "Artist 6",      img: "assets/media_40.jpg" } ] },
  { heading: "Beauty Therapist", people: [
      { name: "Shalu",       img: "assets/media_41.jpg" },
      { name: "Therapist 1", img: "assets/media_42.jpg" },
      { name: "Therapist 2", img: "assets/media_43.jpg" } ] },
  { heading: "Office Support Staff", people: [
      { name: "Neeraj Kumar", img: "assets/media_44.jpg" } ] }
];

/* ---------- 2. RENDER HELPERS ---------- */
const $ = (id) => document.getElementById(id);
const rupee = (n) => "\u20B9" + n;

function renderBadges() {
  $("badges").innerHTML = badges
    .map((b) => `<div class="badge"><img src="${b.img}" alt="${b.label}"></div>`)
    .join("");
}

function renderTiles() {
  $("serviceTiles").innerHTML = serviceGroups
    .map((g) => `<a class="tile" href="#services"><img src="${g.img}" alt="${g.title}" style="object-position:${g.pos}"><h3>${g.title}</h3></a>`)
    .join("");
}

function renderTestimonials() {
  $("testimonials").innerHTML = testimonials
    .map((t) => `
      <div class="card">
        <div class="rating">\u2605\u2605\u2605\u2605\u2605</div>
        <p>${t.text}</p>
        <strong>${t.name}</strong>
      </div>`)
    .join("");
}

function renderServices() {
  $("serviceTables").innerHTML = serviceGroups
    .map((g) => `
      <div class="svc-block">
        <h2>${g.title}</h2>
        <table class="svc-table">
          <thead><tr><th>Service</th><th>Time</th><th>Service Rate</th><th class="member">Member Rate</th></tr></thead>
          <tbody>${g.rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${rupee(r[2])}</td><td class="member">${rupee(0)}</td></tr>`).join("")}</tbody>
        </table>
        <div class="svc-card"><img src="${g.img}" alt="${g.title}" loading="lazy" style="object-position:${g.pos}"><h3>${g.title}</h3></div>
      </div>`)
    .join("");
  $("facilities").innerHTML = facilities.map((f) => `<li>${f}</li>`).join("");
}

function renderTable(el, data) {
  el.innerHTML =
    `<thead><tr>${data.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>` +
    `<tbody>${data.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>`;
}

function renderTeam() {
  $("teamWrap").innerHTML = team
    .map((group) => `
      ${group.heading ? `<h3>${group.heading}</h3>` : ""}
      <div class="team-grid">
        ${group.people.map((p) => `<div class="member-card"><img src="${p.img}" alt="${p.name}" loading="lazy"><span>${p.name}${p.role ? "<br>" + p.role : ""}</span></div>`).join("")}
      </div>`)
    .join("");
}

/* ---------- 3. PAGE NAVIGATION ---------- */
const pages = ["home", "about", "services", "membership", "giftcards", "team", "contact"];

function showPage() {
  const name = location.hash.replace("#", "");
  const target = pages.includes(name) ? name : "home";

  pages.forEach((p) => { $("page-" + p).hidden = p !== target; });
  document.querySelectorAll("#mainNav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.page === target);
  });
  window.scrollTo({ top: 0, behavior: "auto" });
}

/* ---------- 4. BACK-TO-TOP ---------- */
function setupToTop() {
  const btn = $("toTop");
  window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 300));
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- 5. BOOKING FORMS ---------- */
function setupForms() {
  document.querySelectorAll("[data-booking]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let note = form.querySelector(".form-note");
      if (!note) {
        note = document.createElement("p");
        note.className = "form-note";
        form.appendChild(note);
      }
      note.textContent = "Thank you! We will confirm your appointment shortly.";
      form.reset();
    });
  });
}

/* ---------- INIT ---------- */
renderBadges();
renderTiles();
renderTestimonials();
renderServices();
renderTable($("membershipTable"), membership);
renderTable($("giftTable"), giftCards);
renderTeam();
setupToTop();
setupForms();
window.addEventListener("hashchange", showPage);
showPage();