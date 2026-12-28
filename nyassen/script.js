const COMPANY_EMAIL = "nyassencompany@gmail.com";

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
const setMenu = open => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));

const projects = [
 {
  "type": "design",
  "title": "Villa with pool",
  "note": "3D design visuals",
  "images": [
   "images/07.jpg",
   "images/05.jpg",
   "images/06.jpg",
   "images/08.jpg",
   "images/09.jpg",
   "images/10.jpg",
   "images/11.jpg",
   "images/12.jpg",
   "images/13.jpg",
   "images/14.jpg"
  ]
 },
 {
  "type": "design",
  "title": "Two-storey family homes",
  "note": "3D design visuals",
  "images": [
   "images/20.jpg",
   "images/17.jpg",
   "images/18.jpg",
   "images/21.jpg",
   "images/22.jpg",
   "images/23.jpg",
   "images/24.jpg",
   "images/25.jpg",
   "images/26.jpg",
   "images/28.jpg",
   "images/30.jpg",
   "images/31.jpg",
   "images/35.jpg",
   "images/37.jpg",
   "images/39.jpg",
   "images/42.jpg",
   "images/43.jpg",
   "images/45.jpg",
   "images/47.jpg",
   "images/52.jpg",
   "images/53.jpg",
   "images/54.jpg",
   "images/56.jpg",
   "images/15.jpg",
   "images/27.jpg",
   "images/44.jpg",
   "images/46.jpg"
  ]
 },
 {
  "type": "design",
  "title": "Bungalows and compounds",
  "note": "3D design visuals",
  "images": [
   "images/00.jpg",
   "images/01.jpg",
   "images/02.jpg",
   "images/03.jpg",
   "images/04.jpg",
   "images/33.jpg",
   "images/34.jpg",
   "images/36.jpg",
   "images/40.jpg",
   "images/41.jpg",
   "images/48.jpg",
   "images/49.jpg",
   "images/50.jpg",
   "images/55.jpg"
  ]
 },
 {
  "type": "design",
  "title": "Commercial and mixed-use",
  "note": "3D design visuals",
  "images": [
   "images/57.jpg",
   "images/19.jpg",
   "images/38.jpg",
   "images/51.jpg"
  ]
 },
 {
  "type": "site",
  "title": "Construction sites",
  "note": "Buildings in progress",
  "images": [
   "images/32.jpg",
   "images/16.jpg",
   "images/29.jpg"
  ]
 },
 {
  "type": "site",
  "title": "Land surveying",
  "note": "Our team in the field",
  "images": [
   "images/58.jpg",
   "images/59.jpg"
  ]
 }
];

const viewer = document.getElementById("viewer");
const big = viewer.querySelector("img");
let current, index = 0;
function show(step) {
  index = (index + step + current.images.length) % current.images.length;
  big.src = current.images[index];
  big.alt = `${current.title}, image ${index + 1}`;
  document.getElementById("count").textContent = `${index + 1} / ${current.images.length}`;
}
projects.forEach(p => {
  const card = document.createElement("article");
  card.dataset.type = p.type;
  card.innerHTML = `<button class="cover"><img src="${p.images[0]}" alt="${p.title}" loading="lazy"></button><h3>${p.title}</h3><p>${p.note} · ${p.images.length} images</p>`;
  card.querySelector("button").addEventListener("click", () => { current = p; index = 0; show(0); viewer.showModal(); });
  document.getElementById("gallery").append(card);
});
document.getElementById("prev").onclick = () => show(-1);
document.getElementById("next").onclick = () => show(1);
document.getElementById("close").onclick = () => viewer.close();
viewer.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(-1);
  if (e.key === "ArrowRight") show(1);
});

const filters = document.querySelectorAll("[data-filter]");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(b => b.classList.toggle("active", b === button));
  document.querySelectorAll("article[data-type]").forEach(card => {
    card.hidden = button.dataset.filter !== "all" && card.dataset.type !== button.dataset.filter;
  });
}));

document.getElementById("quote").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.target);
  const body = `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\n\n${data.get("message")}`;
  location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(body)}`;
  document.getElementById("status").textContent = "Your email app should open. Press send there to finish.";
});

document.getElementById("email").textContent = COMPANY_EMAIL;
document.getElementById("year").textContent = new Date().getFullYear();

const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("seen"); reveal.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll("h2, dl div, ol li, article, .about-photo, #quote").forEach(el => {
  el.classList.add("reveal");
  reveal.observe(el);
});
