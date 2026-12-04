import { render } from "../ui/render.js";

const searchInput = document.querySelector("#search");
const categoryBtn = document.querySelector("#category-btn");
const categoryModal = document.querySelector("#category-modal");
const sortBtn = document.querySelector("#sort-btn");
const sortModal = document.querySelector("#sort-modal");

let plants = [];
let searchText = "";
let selectedCategory = "ALL";
let selectedSort = "none";

export function showPlants(data) {
  plants = data;
  categoryMenu();
  controlDisplay();
}

function controlDisplay() {
  const result = plants.filter((plant) => {
    const matchesSearch =
      plant.name.toLowerCase().includes(searchText) ||
      plant.scientificName.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "ALL" || plant.category === selectedCategory;

    return matchesCategory && matchesSearch;
  });

  if (selectedSort === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (selectedSort === "name-desc") {
    result.sort((a, b) => b.name.localeCompare(a.name));
  } else if (selectedSort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (selectedSort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (selectedSort === "quantity-asc") {
    result.sort((a, b) => a.quantity - b.quantity);
  } else if (selectedSort === "quantity-desc") {
    result.sort((a, b) => b.quantity - a.quantity);
  }

  render(result);
}

function categoryMenu() {
  const categories = ["ALL", ...new Set(plants.map((plant) => plant.category))];

  categoryModal.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.textContent = category === "ALL" ? "Tous" : category;
    button.className =
      "block w-full text-left rounded-md px-2 py-1 text-sm hover:bg-[#57b03f]/20";
    button.dataset.category = category;
    categoryModal.append(button);
  });
}

categoryBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  sortModal.classList.add("hidden");
  categoryModal.classList.toggle("hidden");
});

sortBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  categoryModal.classList.add("hidden");
  sortModal.classList.toggle("hidden");
});

document.addEventListener("click", () => {
  categoryModal.classList.add("hidden");
  sortModal.classList.add("hidden");
});

categoryModal.addEventListener("click", (e) => {
  const clicked = e.target.closest("button[data-category]");
  if (!clicked) {
    return;
  }
  selectedCategory = clicked.dataset.category;
  categoryBtn.textContent = clicked.textContent;
  categoryModal.classList.add("hidden");
  controlDisplay();
});

sortModal.addEventListener("click", (e) => {
  const clicked = e.target.closest("button[data-sort]");
  if (!clicked) {
    return;
  }
  selectedSort = clicked.dataset.sort;
  sortBtn.textContent = clicked.textContent;
  sortModal.classList.add("hidden");
  controlDisplay();
});

searchInput.addEventListener("input", () => {
  searchText = searchInput.value.trim().toLowerCase();
  controlDisplay();
});

//search
