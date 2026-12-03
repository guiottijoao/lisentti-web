const BAG_KEY = "lisentti-bag";
const DEFAULT_BAG_COUNT = 2;

const getBagCount = () => {
  try {
    const stored = parseInt(localStorage.getItem(BAG_KEY), 10);

    return Number.isNaN(stored) ? DEFAULT_BAG_COUNT : stored;
  } catch {
    return DEFAULT_BAG_COUNT;
  }
};

const setBagCount = (count) => {
  try {
    localStorage.setItem(BAG_KEY, count);
  } catch {}

  $$("[data-count]").forEach((badge) => {
    badge.textContent = count;
  });
};

const addToBag = (quantity = 1) => setBagCount(getBagCount() + quantity);

setBagCount(getBagCount());

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-add]")) addToBag();
});
