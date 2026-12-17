// Progressive enhancement: navigation stays usable without JavaScript.
const menu = document.querySelector(".menu-button");
const nav = document.querySelector("#navlinks");
const mobile = window.matchMedia("(max-width: 650px)");
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-collapsed", !open && mobile.matches);
}
setMenu(!mobile.matches);
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  if (mobile.matches) setMenu(false);
}));
mobile.addEventListener("change", () => setMenu(!mobile.matches));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobile.matches && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false); menu.focus();
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
// A warning is visible whenever a student-authored passage remains incomplete.
const unfinished = document.querySelectorAll("[data-student]");
const draft = document.querySelector("#draft");
if (draft) draft.hidden = unfinished.length === 0;
