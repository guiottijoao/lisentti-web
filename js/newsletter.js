const newsletterForm = $(".news__form");

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const input = $("input", newsletterForm);

  if (!isValidEmail(input.value)) {
    showMessage(newsletterForm, "Please enter a valid email address.");
    return;
  }

  showMessage(newsletterForm, "Thank you. Welcome to L'Atelier Club.", true);
  input.value = "";
});
