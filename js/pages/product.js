const mainImage = $("#mainImg");
const quantityBox = $("[data-qty]");

const selectOnly = (elements, selected) => {
  elements.forEach((element) => element.classList.toggle("is-on", element === selected));
};

const setupGallery = () => {
  const thumbs = $$(".thumb");

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      mainImage.src = thumb.dataset.full;
      mainImage.alt = thumb.dataset.alt;
      selectOnly(thumbs, thumb);
    });
  });
};

const setupColors = () => {
  const swatches = $$(".sw");

  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => {
      selectOnly(swatches, swatch);
      $("#colorName").textContent = swatch.dataset.name;
    });
  });
};

const setupSizes = () => {
  const sizes = $$(".size");

  sizes.forEach((size) => {
    size.addEventListener("click", () => {
      selectOnly(sizes, size);
      sizes.forEach((item) => item.setAttribute("aria-pressed", item === size));
    });
  });
};

const setTabOpen = (tab, isOpen) => {
  tab.classList.toggle("is-open", isOpen);
  $(".tab__btn", tab).setAttribute("aria-expanded", isOpen);
};

const setupTabs = () => {
  const tabs = $$(".tab");

  tabs.forEach((tab) => {
    $(".tab__btn", tab).addEventListener("click", () => {
      const shouldOpen = !tab.classList.contains("is-open");

      tabs.forEach((item) => setTabOpen(item, false));
      setTabOpen(tab, shouldOpen);
    });
  });
};

setupGallery();
setupColors();
setupSizes();
setupTabs();
setupQuantity(quantityBox);

$("#addCart").addEventListener("click", () => addToBag(getQuantity(quantityBox)));
