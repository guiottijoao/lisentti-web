const loginForm = $("#loginForm");

const getLoginError = () => {
  if (!isValidEmail($("#le").value)) return "Please enter a valid email address.";
  if (!$("#lp").value) return "Please enter your password.";

  return null;
};

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const error = getLoginError();

  if (error) {
    showMessage(loginForm, error);
    return;
  }

  showMessage(loginForm, "Signed in successfully. Redirecting...", true);
  redirectTo("index.html", 1200);
});
