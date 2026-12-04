import { dataFetch } from "./api/plantsApi.js";
import { getData, saveData } from "./storage/storage.js";
// import { render } from "./ui/render.js";
import { references, quantity, value } from "./ui/statics.js";
import { formula } from "./state/add.js";
import { deletePlant } from "./state/delete.js";
import { edit } from "./state/edit.js";
import { showPlants } from "./state/filterBar.js";
// import {meteo} from "./ui/meteo.js";
import { cityMeteo } from "./api/meteoApi.js";
// meteo();

const meteoInput = document.querySelector("#meteo-search");




  meteoInput.addEventListener("change", async() => {
    const searchText = meteoInput.value.trim().toLowerCase();
    if(!searchText)
      {
        return;
      }
      try{

      const weather = await cityMeteo(searchText);
      console.log(weather);
      }
      catch (error){
        console.error("Impossible de récupérer la météo", error);
      }
  });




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
    refresh();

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

//refresh data

function refresh() {
  showPlants(data);
  references(data);
  quantity(data);
  value(data);
}

//control add buttons

const addBTn = document.querySelector("#ajouter");

function add(newPlant) {
  data.push(newPlant);
  saveData(data);
  refresh();
}
addBTn.addEventListener("click", () => {
  formula(data, add);
});

// control delete buttons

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

// control modifier buttons

function modifier(editedplant) {
  data = edit(data, editedplant);
  saveData(data);
  refresh();
}

plantsDiv.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='modifier']");
  if (!btn) {
    return;
  }
  const card = btn.closest("article");
  const id = card.dataset.id;
  const plant = data.find((plant) => plant.id === id);

  formula(data, modifier, plant);
});
