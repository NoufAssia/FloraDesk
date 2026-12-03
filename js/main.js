import { dataFetch } from "./api/plantsApi.js";
import { getData, saveData } from "./storage/storage.js";
import { render } from "./ui/render.js";
import { references, quantity, value } from "./ui/statics.js";
import { formula } from "./state/add.js";
import { deletePlant } from "./state/delete.js";

// const loading = document.querySelector("#loading");
const errorDiv = document.querySelector("#error-div");
const errorMsg = document.querySelector("#error-message");
// const retryBtn = document.querySelector("#retry-btn");

let data = [];
async function init() {
  try {
    data = getData();
    if (!data) {
      data = await dataFetch();
      saveData(data);
    }
    render(data);
    references(data);
    quantity(data);
    value(data);

    console.log("success", data);
  } catch (error) {
    console.error("failed", error.message);
    errorMsg.textContent = error.message;
    errorDiv.classList.remove("hidden");
    // retryBtn.addEventListener("click", () => {
    //   window.location.reload();
    // });
  }
}
init();

const addBTn = document.querySelector("#ajouter");

function add(newPlant) {
  data.push(newPlant);
  saveData(data);
  refresh();
}
addBTn.addEventListener("click", () => {
  formula(data, add);
});

function refresh() {
  render(data);
  references(data);
  quantity(data);
  value(data);
}

const plantsDiv = document.querySelector("#plants-div");
plantsDiv.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='delete']");
  if (!btn) {
    return;
  }
  const card = btn.closest("article");
  const id = card.dataset.id;

  data = deletePlant(data, id);
  saveData(data);
  refresh();
});
