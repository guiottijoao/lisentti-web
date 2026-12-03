const redirectTo = (url, delay) => {
  setTimeout(() => {
    location.href = url;
  }, delay);
};

$$(".show").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.previousElementSibling;
    const isVisible = input.type === "text";

    input.type = isVisible ? "password" : "text";
    button.textContent = isVisible ? "Show" : "Hide";
  });
});
