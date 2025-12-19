import data from "../data/data.json" assert { type: "json" };

const tabsContainer = document.querySelector(".tabs");
const nameEl = document.getElementById("dest-name");
const descEl = document.getElementById("dest-desc");
const imgEl = document.getElementById("dest-img");
const distanceEl = document.getElementById("dest-distance");
const travelEl = document.getElementById("dest-travel");

// 1️⃣ Initialize tabs
data.destinations.forEach((destination, index) => {
  const tab = document.createElement("button");
  tab.textContent = destination.name;
  tab.classList.add("tab");
  if (index === 0) tab.classList.add("active"); // default active

  tab.addEventListener("click", () => {
    updateDestination(destination);
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });

  tabsContainer.appendChild(tab);
});

// 2️⃣ Update content function
function updateDestination(dest) {
  nameEl.textContent = dest.name;
  descEl.textContent = dest.description;
  imgEl.src = dest.images.png;
  imgEl.alt = dest.name;
  distanceEl.textContent = dest.distance;
  travelEl.textContent = dest.travel;
}

// 3️⃣ Initialize first destination
updateDestination(data.destinations[0]);
