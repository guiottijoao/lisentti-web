const MIN_PASSWORD_SCORE = 3;
const STRENGTH_LABELS = [
  "Use 8+ characters with letters, numbers and a symbol",
  "Weak password",
  "Fair password",
  "Good password",
  "Strong security standard met",
];

const registerForm = $("#regForm");
const passwordInput = $("#rp");

const getPasswordScore = (password) => {
  const rules = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  return rules.filter(Boolean).length;
};

const updateStrengthMeter = () => {
  const password = passwordInput.value;
  const level = password ? Math.max(1, getPasswordScore(password)) : 0;

  $(".meter").dataset.s = level;
  $("#meterT").textContent = STRENGTH_LABELS[level];
};

const getRegisterError = () => {
  if (!$("#rf").value.trim() || !$("#rl").value.trim()) {
    return "Please enter your first and last name.";
  }

  if (!isValidEmail($("#re").value)) return "Please enter a valid email address.";

  if (getPasswordScore(passwordInput.value) < MIN_PASSWORD_SCORE) {
    return "Choose a stronger password (8+ characters, upper/lower case, number or symbol).";
  }

  if (passwordInput.value !== $("#rc").value) return "Passwords do not match.";
  if (!$("#terms").checked) return "Please accept the Terms & Conditions.";

  return null;
};

passwordInput.addEventListener("input", updateStrengthMeter);

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const error = getRegisterError();

  if (error) {
    showMessage(registerForm, error);
    return;
  }

  showMessage(registerForm, "Account created. Redirecting to sign in...", true);
  redirectTo("login.html", 1400);
});
