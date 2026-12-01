import { dataFetch } from "./api/plantsApi.js";

// const loading = document.querySelector("#loading");
const errorDiv = document.querySelector("#error-div");
const errorMsg = document.querySelector("#error-message");
// const retryBtn = document.querySelector("#retry-btn");

async function manageError() {
  try {
    const data = await dataFetch();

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
manageError();
