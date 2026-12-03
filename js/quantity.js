const MIN_QUANTITY = 1;
const MAX_QUANTITY = 10;

const getQuantity = (root) => Number($("output", root).textContent);

const setupQuantity = (box, onChange = () => {}) => {
  const output = $("output", box);
  const [minusButton, plusButton] = $$("button", box);

  const change = (step) => {
    const next = Number(output.textContent) + step;

    output.textContent = Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, next));
    onChange();
  };

  minusButton.addEventListener("click", () => change(-1));
  plusButton.addEventListener("click", () => change(1));
};
