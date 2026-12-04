const hamburger = document.querySelector(".hamburger");
const menu = document.getElementById("menu");
const dropdownLink = document.querySelector(".dropdown > a");

// Hampurilaisvalikon avaus ja sulkeminen
hamburger.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", isOpen);
});

// Mobiilissa Trips avaa alivalikon sivulle siirtymisen sijaan
dropdownLink.addEventListener("click", (e) => {
  if (window.matchMedia("(max-width: 700px)").matches) {
    e.preventDefault();
    e.currentTarget.parentElement.classList.toggle("open");
  }
});

const current = location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".menu a").forEach(link => {
  if (link.getAttribute("href") === current) {
    link.classList.add("active");

    // Jos ollaan esim. spain.html, korosta myös Trips
    const dropdown = link.closest(".dropdown");
    if (dropdown) {
      dropdown.querySelector(":scope > a").classList.add("active");
    }
  }
});