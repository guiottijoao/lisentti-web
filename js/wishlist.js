document.addEventListener("click", (event) => {
  const button = event.target.closest(".heart, #wish");

  if (button) togglePressed(button);
});
