const TAX_RATE = 0.08;
const PROMO_CODE = "LISENTTI10";
const PROMO_DISCOUNT = 0.1;
const ERROR_COLOR = "#b3261e";

const cartLines = $("#lines");

let discountRate = 0;

const formatMoney = (value) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD" });

const updateSummary = () => {
  const lines = $$(".line", cartLines);
  const quantity = lines.reduce((total, line) => total + getQuantity(line), 0);
  const subtotal = lines.reduce(
    (total, line) => total + getQuantity(line) * Number(line.dataset.price),
    0,
  );
  const discount = subtotal * discountRate;
  const shipping = Number($("[name=ship]:checked").value);
  const tax = (subtotal - discount) * TAX_RATE;
  const shippingLabel = $("#shp");

  $("#sub").textContent = formatMoney(subtotal);
  $("#cnt").textContent = quantity;
  $("#discRow").hidden = !discountRate;
  $("#disc").textContent = `-${formatMoney(discount)}`;
  shippingLabel.textContent = shipping ? formatMoney(shipping) : "Free";
  shippingLabel.classList.toggle("free", !shipping);
  $("#tax").textContent = formatMoney(tax);
  $("#tot").textContent = formatMoney(subtotal - discount + shipping + tax);
  $("#emptyBag").hidden = lines.length > 0;

  setBagCount(quantity);
};

const applyPromo = () => {
  const isValid = $("#promo").value.trim().toUpperCase() === PROMO_CODE;
  const message = $("#promoMsg");

  discountRate = isValid ? PROMO_DISCOUNT : 0;
  message.className = `msg ${isValid ? "ok" : "err"}`;
  message.textContent = isValid
    ? "Code applied: 10% off."
    : `Invalid promo code (try ${PROMO_CODE}).`;

  updateSummary();
};

const validateCheckout = () => {
  if (!$$(".line", cartLines).length) return;

  const fields = $$("#checkout input[required]");

  fields.forEach((field) => {
    field.style.borderColor = field.value.trim() ? "" : ERROR_COLOR;
  });

  fields.find((field) => !field.value.trim())?.focus();
};

$$(".line", cartLines).forEach((line) => {
  setupQuantity($("[data-qty]", line), updateSummary);

  $(".rm", line).addEventListener("click", () => {
    line.remove();
    updateSummary();
  });
});

$$("[name=ship]").forEach((option) => option.addEventListener("change", updateSummary));
$("#applyPromo").addEventListener("click", applyPromo);
$("#buy").addEventListener("click", validateCheckout);

updateSummary();
