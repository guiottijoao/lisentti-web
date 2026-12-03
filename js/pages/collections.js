const productGrid = $("#products");
const productCards = $$(".card", productGrid);
const filterSelects = $$(".filters__l select");
const sortSelect = $("#f-sort");
const loadMoreButton = $("#loadMore");

let showAllProducts = false;

const sorters = {
  new: (a, b) => a.dataset.i - b.dataset.i,
  asc: (a, b) => a.dataset.price - b.dataset.price,
  desc: (a, b) => b.dataset.price - a.dataset.price,
};

const matchesFilter = (card, { name, value }) => {
  if (!value) return true;

  if (name === "price") {
    const [min, max] = value.split("-").map(Number);
    const price = Number(card.dataset.price);

    return price >= min && price < max;
  }

  if (name === "size") return card.dataset.size.split(" ").includes(value);

  return card.dataset[name] === value;
};

const isVisible = (card) => {
  const isUnlocked = showAllProducts || !("more" in card.dataset);

  return isUnlocked && filterSelects.every((select) => matchesFilter(card, select));
};

const renderProducts = () => {
  [...productCards].sort(sorters[sortSelect.value]).forEach((card) => productGrid.append(card));

  productCards.forEach((card) => {
    card.hidden = !isVisible(card);
  });

  $(".empty").hidden = productCards.some((card) => !card.hidden);
  loadMoreButton.hidden = showAllProducts;
};

[...filterSelects, sortSelect].forEach((select) =>
  select.addEventListener("change", renderProducts),
);

loadMoreButton.addEventListener("click", () => {
  showAllProducts = true;
  renderProducts();
});

renderProducts();
