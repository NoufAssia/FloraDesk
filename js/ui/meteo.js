import { cityMeteo } from "../api/meteoApi.js";

// const meteoInput = document.querySelector("#meteo-search");
// const cityName = document.querySelector(".city-name");
// const citytemp = document.querySelector("#temp");
// const cityvitess = document.querySelector("#vitess");
// const cityprecipitation = document.querySelector("#precipitation");

const meteoInput = document.querySelector("#meteo-search");
const loading = document.querySelector("#meteo-loading");
const errorMsg = document.querySelector("#ermeteo-message");
const meteoDetails = document.querySelector("#meteo-details");
const cityName = document.querySelector("#city-name");
const temp = document.querySelector("#temp");
const vitess = document.querySelector("#vitess");
const precipitation = document.querySelector("#precipitation");
const conseil = document.querySelector("#conseil");
const conceilText = document.querySelector("#conceil-text");
const meteoEtat = document.querySelector("#meteo-etat");
// console.log(
//   meteoInput,
//   loading,
//   errorMsg,
//   meteoDetails,
//   cityName,
//   temp,
//   vitess,
//   precipitation,
//   conseil,
//   conceilText,
//   meteoEtat,
// );
function hidden() {
  loading.classList.add("hidden");
  errorMsg.classList.add("hidden");
  meteoDetails.classList.add("hidden");
  conseil.classList.add("hidden");
}

function loadingF() {
  hidden();
  loading.classList.remove("hidden");
}

function errorF(message) {
  hidden();
  errorMsg.classList.remove("hidden");
  errorMsg.textContent = message;
}

// function meteoInfos(city, conseilMsg){
//     hidden();

// }
export function meteoControl() {
  meteoInput.addEventListener("change", search);
}

async function search() {
  const searchText = meteoInput.value.trim().toLowerCase();
  if (!searchText) {
    return;
  }
  loadingF();
  try {
    const weather = await cityMeteo(searchText);
    console.log(weather);
    cityInfos(searchText, weather);
  } catch (error) {
    console.error(error);
    errorF(error.message);
  }
}

function cityInfos(city, meteo) {
  hidden();
  cityName.textContent = city;
  temp.textContent = `${meteo.current.temperature_2m} °C`;
  vitess.textContent = `${meteo.current.wind_speed_10m} Km/h`;
  precipitation.textContent = `${meteo.current.precipitation} mm`;
  // rain: meteo.daily.precipitation_probability_max[0],
  weatherCode(meteo);
  meteoDetails.classList.remove("hidden");
  conseil.classList.remove("hidden");
}

function weatherCode(object) {
  const code = object.current.weather_code;
  if (code === 0) {
    conceilText.textContent = "Arroser le matin ou le soir.";
    meteoEtat.textContent = "Ciel clair";
  } else if (code >= 1 && code <= 3) {
    conceilText.textContent = "Entretien normal des plantes.";
    meteoEtat.textContent = "Temps nuageux";
  } else if (code === 45 || code === 48) {
    conceilText.textContent = "Bien aérer les plantes.";
    meteoEtat.textContent = "Brouillard";
  } else if (code >= 51 && code <= 67) {
    conceilText.textContent = "Réduire l'arrosage extérieur.";
    meteoEtat.textContent = "Pluie";
  } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    conceilText.textContent = "Proteger les jeunes plants du froid.";
    meteoEtat.textContent = "Neige";
  } else if (code >= 80 && code <= 82) {
    conceilText.textContent = "Réduire l'arrosage et vérifier le drainage.";
    meteoEtat.textContent = "Averses";
  } else if (code >= 95 && code <= 99) {
    conceilText.textContent = "Protéger les plants et ranger le matériel.";
    meteoEtat.textContent = "Orage";
  } else {
    conceilText.textContent = "Surveillez la météo.";
    meteoEtat.textContent = "Conditions inconnues";
  }
}
