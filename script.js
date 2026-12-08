// ---------- MENU DATA (edit names, descriptions and prices here) ----------
const MENU = [
  {c:"Curries", n:"Dal Makhani", d:"Creamy black lentils, slow cooked", p:[["Full",150],["Half",75]]},
  {c:"Curries", n:"Rajma Gravy", d:"Kidney beans in a thick gravy", p:[["Full",150],["Half",75]]},
  {c:"Curries", n:"Chole Masala", d:"Spiced chickpea curry", p:[["Full",150],["Half",75]]},
  {c:"Curries", n:"Mix Veg Gravy", d:"Mixed vegetables in gravy", p:[["Full",220],["Half",110]]},
  {c:"Curries", n:"Aalo Shimla Mirch (Dry)", d:"Potato and capsicum, dry style", p:[["Full",220],["Half",110]]},
  {c:"Curries", n:"Paneer Bhurji", d:"Scrambled paneer with spices", p:[["Full",300],["Half",150]]},
  {c:"Curries", n:"Paneer Kolhapuri", d:"Paneer in a spicy Kolhapuri masala", p:[["Full",300],["Half",150]]},
  {c:"Curries", n:"Baingan ka Bharta", d:"Smoky mashed brinjal", p:[["Full",100],["Half",60]]},
  {c:"Curries", n:"Kadi Pakoda", d:"Pakodas in a tangy yogurt kadi", p:[["Full",100],["Half",60]]},
  {c:"Curries", n:"Stuffed Karela", d:"Bitter gourd with a spiced filling", p:[["Plate",80]]},
  {c:"Parathas and rotis", n:"Aloo Paratha", d:"Stuffed with spiced potato", p:[["Each",50]]},
  {c:"Parathas and rotis", n:"Paneer Paratha", d:"Stuffed with paneer", p:[["Each",60]]},
  {c:"Parathas and rotis", n:"Methi Paratha", d:"Made with fenugreek leaves", p:[["Each",50]]},
  {c:"Parathas and rotis", n:"Sattu Paratha", d:"Stuffed with roasted gram flour", p:[["Each",50]]},
  {c:"Parathas and rotis", n:"Fulka", d:"Soft phulka roti", p:[["Each",15]]},
  {c:"Parathas and rotis", n:"Ghee Fulka", d:"Phulka roti with ghee", p:[["Each",25]]},
  {c:"Rice", n:"Jeera Rice", d:"Cumin rice, plain or with gravy", p:[["No gravy",50],["With gravy",125]]},
  {c:"Rice", n:"Veg Rice", d:"Rice cooked with vegetables", p:[["Plate",70]]},
  {c:"Snacks and sweets", n:"Chole Bhature", d:"Chickpea curry with fried bhature", p:[["Plate",160]]},
  {c:"Snacks and sweets", n:"Wheat Pasta", d:"Pasta made with wheat", p:[["Plate",80]]},
  {c:"Snacks and sweets", n:"Bread Pakoda", d:"Fried bread fritters", p:[["2 pieces",40]]},
  {c:"Snacks and sweets", n:"Lassi (sweet)", d:"Chilled sweet yogurt drink", p:[["Each",50]]},
  {c:"Snacks and sweets", n:"Rice Kheer (sweet)", d:"Sweet rice pudding", p:[["Half",60]]}
];

// Optional written reviews. Add real ones like {text:"Great dal makhani", who:"Asha"}
const REVIEWS = [];

const WHATSAPP = "917411510669";
const SLOTS = [[690, 900], [1050, 1200]];  // 11:30-15:00 and 17:30-20:00, in minutes
const $ = id => document.getElementById(id);

// ---------- Menu: category buttons + search ----------
const cats = ["All", ...new Set(MENU.map(i => i.c))];
let cat = "All";
function showMenu() {
  const q = $("search").value.trim().toLowerCase();
  const list = MENU.filter(i => (cat === "All" || i.c === cat) &&
    (i.n + " " + i.d).toLowerCase().includes(q));
  $("menuGrid").innerHTML = list.length ? list.map(i =>
    `<article class="item"><h3>${i.n}</h3><p>${i.d}</p><div class="prices">` +
    i.p.map(([l, v]) => `<div class="price"><span>${l}</span><b>${v}</b></div>`).join("") +
    `</div></article>`).join("") : `<p class="empty">No dishes match. Try another word.</p>`;
  document.querySelectorAll("#tabs button").forEach(b =>
    b.setAttribute("aria-pressed", b.textContent === cat));
}
$("tabs").innerHTML = cats.map(c => `<button type="button">${c}</button>`).join("");
$("tabs").addEventListener("click", e => { if (e.target.matches("button")) { cat = e.target.textContent; showMenu(); } });
$("search").addEventListener("input", showMenu);
showMenu();

// ---------- Written reviews (only shown if you add some) ----------
$("reviewGrid").innerHTML = REVIEWS.map(r =>
  `<blockquote class="quote"><p>${r.text}</p><footer>${r.who}</footer></blockquote>`).join("");

// ---------- Open / closed status (India time) ----------
function fmt(m) {
  const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0");
  return ((h + 11) % 12 + 1) + ":" + mm + (h < 12 ? " AM" : " PM");
}
function updateStatus() {
  const n = new Date(new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  const t = n.getHours() * 60 + n.getMinutes(), day = n.getDay(), openDay = day !== 3;
  const cur = openDay && SLOTS.find(s => t >= s[0] && t < s[1]);
  const next = openDay && SLOTS.find(s => t < s[0]);
  let text, open = false;
  if (cur) { open = true; text = "Open now, until " + fmt(cur[1]); }
  else if (next) { text = "Closed now, opens at " + fmt(next[0]); }
  else {
    const tomorrow = (day + 1) % 7 !== 3;
    text = "Closed now, opens " + (tomorrow ? "tomorrow" : "on Thursday") + " at " + fmt(SLOTS[0][0]);
  }
  $("openStatus").textContent = text;
  $("openStatus").className = "status" + (open ? " open" : "");
}
updateStatus();
setInterval(updateStatus, 60000);

// ---------- Gallery: hide missing photos, click to enlarge ----------
const box = $("lightbox");
document.querySelectorAll("#gallery img").forEach(img => {
  img.addEventListener("error", () => img.parentElement.remove());
  img.addEventListener("click", () => {
    box.querySelector("img").src = img.src;
    box.querySelector("img").alt = img.alt;
    box.hidden = false;
  });
});
box.addEventListener("click", () => { box.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") box.hidden = true; });

// ---------- Contact form: opens WhatsApp with the message ----------
$("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("name").value.trim(), phone = $("phone").value.trim(), msg = $("msg").value.trim();
  if (!name || !msg || phone.replace(/\D/g, "").length < 10) {
    $("formMsg").textContent = "Enter your name, a 10-digit phone number and your message.";
    return;
  }
  $("formMsg").textContent = "";
  const text = `Hello Punjabi Tadka, I am ${name} (${phone}).\n${msg}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
