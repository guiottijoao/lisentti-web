const menuButton = $(".hdr__menu");
const mainNav = $("#nav");

menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");

  menuButton.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  mainNav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
});
