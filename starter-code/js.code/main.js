import { Header } from "./header.js";
import { Home } from "./home.js";


const app = document.getElementById("app");

app.innerHTML = `
  ${Header()}
  ${Home()}
`;

const nav = document.querySelector(".primary-navigation");
const toggleBtn = document.querySelector(".mobile-nav-toggle");
const hamburgerIcon = document.querySelector(".icon-hamburger");
const closeIcon = document.querySelector(".icon-close");

toggleBtn.addEventListener("click", () => {
  const isVisible = nav.getAttribute("data-visible") === "true";

  nav.setAttribute("data-visible", !isVisible);

  hamburgerIcon.hidden = !hamburgerIcon.hidden;
  closeIcon.hidden = !closeIcon.hidden;
});

