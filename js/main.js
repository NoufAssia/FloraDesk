import { dataFetch } from "./api/plantsApi.js";
import { getData, saveData } from "./storage/storage.js";
import { render } from "./ui/render.js";
import { references, quantity, value } from "./ui/statics.js";
import {
  getCategories,
  getExposition,
  getWatering,
  formula,
} from "./state/add.js";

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

addBTn.addEventListener("click", () => {
  formula(data, (newPlant) => {
    data.push(newPlant);
    saveData(data);
    render(data);
    references(data);
    quantity(data);
    value(data);
  });
});
