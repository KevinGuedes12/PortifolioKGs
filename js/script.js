const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");
const mobile = window.matchMedia("(max-width: 720px)");

function setMenuOpen(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!menu.classList.contains("open"));
});

document.addEventListener("click", (event) => {
  if (!menuButton.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

mobile.addEventListener("change", () => setMenuOpen(false));
