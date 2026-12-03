const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const isValidEmail = (value) => /^\S+@\S+\.\S+$/.test(value.trim());

const showMessage = (container, text, isSuccess = false) => {
  const message = $(".msg", container);

  message.className = `msg ${isSuccess ? "ok" : "err"}`;
  message.textContent = text;
};

const togglePressed = (button) => {
  const isPressed = button.getAttribute("aria-pressed") === "true";

  button.setAttribute("aria-pressed", !isPressed);
};
