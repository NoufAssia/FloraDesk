//extract the options

export function getCategories(data) {
  const categories = [
    ...new Set(
      data.map((c) => {
        return c.category;
      }),
    ),
  ];
  //   console.log("categories", categories);
  return categories;
}

export function getExposition(data) {
  const exposition = [
    ...new Set(
      data.map((c) => {
        return c.exposition;
      }),
    ),
  ];
  // console.log("exposition", exposition);
  return exposition;
}

export function getWatering(data) {
  const watering = [
    ...new Set(
      data.map((c) => {
        return c.watering;
      }),
    ),
  ];

  // console.log("watering", watering);
  return watering;
}

export function formula(data, add, plant) {
  const formula = document.createElement("div");
  formula.id = "parent-formula";
  formula.className =
    "  fixed inset-0 z-50 bg-black/50 p-4 flex items-center justify-center";

  const div = document.createElement("div");
  div.className = "w-full max-w-3xl rounded-xl bg-white p-6 shadow-xl";

  const divTop = document.createElement("div");
  divTop.className = "flex justify-between gap-4 items-center mt-4 mb-4";

  const h2 = document.createElement("h2");
  h2.className = "text-xl font-bold";
  h2.textContent = plant ? "Modifier la plante" : "Ajouter une plante";

  const button = document.createElement("button");
  button.className =
    "rounded-2xl border-slate-300 px-3 py-1 text-2xl border hover:bg-[#57b03f] hover:border-none hover:text-white focus-within:ring-2 focus-within:ring-[#57b03f] outline-none";
  button.id = "close-btn";
  button.textContent = "X";
  button.type = "button";

  const form = document.createElement("form");
  form.id = "modal-form";
  form.className = "space-y-3";
  form.noValidate = true;

  //name

  const labelName = document.createElement("label");
  labelName.htmlFor = "input-name";
  labelName.className = "mb-1 block";
  labelName.textContent = "Nom";

  const inputName = document.createElement("input");
  inputName.id = "input-name";
  inputName.name = "input-name";
  inputName.type = "text";
  inputName.required = true;
  inputName.className =
    "w-full rounded-lg border  focus-within:ring-2 focus-within:ring-[#57b03f] outline-none p-2 text-gray-600";
  inputName.placeholder = "Ex: Menthe Verte";

  const pName = document.createElement("p");
  pName.id = "name-error";
  pName.className = "mt-1 text-sm text-red-600";

  //scientificName

  const scName = document.createElement("label");
  scName.htmlFor = "input-scname";
  scName.className = "mb-1 block";
  scName.textContent = "Nom scientifique";

  const inputscName = document.createElement("input");
  inputscName.id = "input-scname";
  inputscName.name = "input-scname";
  inputscName.type = "text";
  inputscName.required = true;
  inputscName.className =
    "w-full rounded-lg border  focus-within:ring-2 focus-within:ring-[#57b03f] outline-none p-2 text-gray-600";
  inputscName.placeholder = "Ex: Mentha spicata";

  const pscName = document.createElement("p");
  pscName.id = "scname-error";
  pscName.className = "mt-1 text-sm text-red-600";

  //category

  const categoryLbl = document.createElement("label");
  categoryLbl.htmlFor = "select-category";
  categoryLbl.className = "mb-1 block";
  categoryLbl.textContent = "Categorie";

  const category = document.createElement("select");
  category.id = "select-category";
  category.name = "select-category";
  category.required = true;
  category.className = "w-full rounded-lg border p-2";

  const firstCategory = document.createElement("option");
  firstCategory.value = "";
  firstCategory.textContent = "-- Choisir --";
  firstCategory.disabled = true;
  firstCategory.selected = true;
  category.append(firstCategory);

  getCategories(data).forEach((cate) => {
    const option = document.createElement("option");
    option.value = cate;
    option.textContent = cate;
    category.append(option);
  });

  const pCategory = document.createElement("p");
  pCategory.id = "category-error";
  pCategory.className = "mt-1 text-sm text-red-600";

  // exposition

  const expositionLbl = document.createElement("label");
  expositionLbl.htmlFor = "select-exposition";
  expositionLbl.className = "mb-1 block";
  expositionLbl.textContent = "Exposition";

  const exposition = document.createElement("select");
  exposition.id = "select-exposition";
  exposition.name = "select-exposition";
  exposition.required = true;
  exposition.className = "w-full rounded-lg border p-2";

  const firstExposition = document.createElement("option");
  firstExposition.value = "";
  firstExposition.textContent = "-- Choisir --";
  firstExposition.disabled = true;
  firstExposition.selected = true;
  exposition.append(firstExposition);

  getExposition(data).forEach((expo) => {
    const option = document.createElement("option");
    option.value = expo;
    option.textContent = expo;
    exposition.append(option);
  });
  const pExposition = document.createElement("p");
  pExposition.id = "exposition-error";
  pExposition.className = "mt-1 text-sm text-red-600";

  //watering

  const wateringLbl = document.createElement("label");
  wateringLbl.htmlFor = "select-watering";
  wateringLbl.className = "mb-1 block";
  wateringLbl.textContent = "Arrosage";

  const watering = document.createElement("select");
  watering.id = "select-watering";
  watering.name = "select-watering";
  watering.required = true;
  watering.className = "w-full rounded-lg border p-2";

  const firstWatering = document.createElement("option");
  firstWatering.value = "";
  firstWatering.textContent = "-- Choisir --";
  firstWatering.disabled = true;
  firstWatering.selected = true;
  watering.append(firstWatering);

  getWatering(data).forEach((wat) => {
    const option = document.createElement("option");
    option.value = wat;
    option.textContent = wat;
    watering.append(option);
  });

  const pWatering = document.createElement("p");
  pWatering.id = "watering-error";
  pWatering.className = "mt-1 text-sm text-red-600";

  //quantity

  const labelQuantity = document.createElement("label");
  labelQuantity.htmlFor = "input-quantity";
  labelQuantity.className = "mb-1 block";
  labelQuantity.textContent = "Quantité";

  const inputQuantity = document.createElement("input");
  inputQuantity.id = "input-quantity";
  inputQuantity.name = "input-quantity";
  inputQuantity.type = "text";
  inputQuantity.required = true;
  inputQuantity.className =
    "w-full rounded-lg border  focus-within:ring-2 focus-within:ring-[#57b03f] outline-none p-2 text-gray-600";
  inputQuantity.placeholder = "Ex: 10";

  const pQuantity = document.createElement("p");
  pQuantity.id = "quantity-error";
  pQuantity.className = "mt-1 text-sm text-red-600";

  //prix

  const labelPrix = document.createElement("label");
  labelPrix.htmlFor = "input-prix";
  labelPrix.className = "mb-1 block";
  labelPrix.textContent = "Prix";

  const inputPrix = document.createElement("input");
  inputPrix.id = "input-prix";
  inputPrix.name = "input-prix";
  inputPrix.type = "text";
  inputPrix.required = true;
  inputPrix.className =
    "w-full rounded-lg border  focus-within:ring-2 focus-within:ring-[#57b03f] outline-none p-2 text-gray-600";
  inputPrix.placeholder = "Ex: 10";

  const pPrix = document.createElement("p");
  pPrix.id = "prix-error";
  pPrix.className = "mt-1 text-sm text-red-600";

  //image

  const labelImage = document.createElement("label");
  labelImage.htmlFor = "input-image";
  labelImage.className = "mb-1 block";
  labelImage.textContent = "Image (optional) ";

  const inputImage = document.createElement("input");
  inputImage.id = "input-image";
  inputImage.name = "input-image";
  inputImage.type = "text";
  inputImage.inputMode = "url";
  inputImage.className =
    "w-full rounded-lg border  focus-within:ring-2 focus-within:ring-[#57b03f] outline-none p-2 text-gray-600";
  inputImage.placeholder = "Ex: https://...";

  const pImage = document.createElement("p");
  pImage.id = "image-error";
  pImage.className = "mt-1 text-sm text-red-600";

  //containers
  const divName = document.createElement("div");
  divName.append(labelName, inputName, pName);

  const divScname = document.createElement("div");
  divScname.append(scName, inputscName, pscName);

  const divCategory = document.createElement("div");
  divCategory.append(categoryLbl, category, pCategory);

  const divExposition = document.createElement("div");
  divExposition.append(expositionLbl, exposition, pExposition);

  const divWatering = document.createElement("div");
  divWatering.append(wateringLbl, watering, pWatering);

  const divQuantity = document.createElement("div");
  divQuantity.append(labelQuantity, inputQuantity, pQuantity);

  const divPrix = document.createElement("div");
  divPrix.append(labelPrix, inputPrix, pPrix);

  const divImage = document.createElement("div");
  divImage.append(labelImage, inputImage, pImage);

  const row1 = document.createElement("div");
  row1.className = "grid grid-cols-2 gap-4";
  row1.append(divName, divScname);

  const row2 = document.createElement("div");
  row2.className = "grid grid-cols-2 gap-4";
  row2.append(divCategory, divExposition);

  const row3 = document.createElement("div");
  row3.className = "grid grid-cols-2 gap-4";
  row3.append(divWatering, divQuantity);

  const row4 = document.createElement("div");
  row4.className = "grid grid-cols-2 gap-4";
  row4.append(divPrix, divImage);

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = plant ? "Enregistrer" : "Confirmer";
  submitBtn.className =
    "rounded-lg bg-[#58a413] px-2 py-[6px] text-[#ffffff]  text-sm hover:bg-[#2b6902] hover:focus-within:ring-[#2b6902] focus-within:ring-2 focus-within:ring-[#58a413] outline-none";

  //cancel btn

  divTop.append(h2, button);
  form.append(row1, row2, row3, row4, submitBtn);
  div.append(divTop, form);
  formula.append(div);
  document.body.append(formula);

  //modifier

  if (plant) {
    inputName.value = plant.name;
    inputscName.value = plant.scientificName;
    category.value = plant.category;
    exposition.value = plant.exposition;
    watering.value = plant.watering;
    inputQuantity.value = plant.quantity;
    inputPrix.value = plant.price;
    inputImage.value = plant.image.startsWith("http") ? plant.image : "";
  }

  //control

  button.addEventListener("click", () => {
    formula.remove();
  });

  formula.addEventListener("click", (e) => {
    if (e.target === formula) {
      formula.remove();
    }
  });

  //check regex

  inputName.addEventListener("input", () => {
    check(inputName, pName, nameRegex, "3 à 30 lettres, sans chiffres");
  });

  inputscName.addEventListener("input", () => {
    check(inputscName, pscName, scNameRegex, "3 à 30 lettres, sans chiffres");
  });
  category.addEventListener("change", () => {
    check(category, pCategory, /^.+$/, "Choisissez une catégorie");
  });
  exposition.addEventListener("change", () => {
    check(exposition, pExposition, /^.+$/, "Choisissez une exposition");
  });
  watering.addEventListener("change", () => {
    check(watering, pWatering, /^.+$/, "Choisissez une arrosage");
  });
  inputQuantity.addEventListener("input", () => {
    check(inputQuantity, pQuantity, quantityRegex, "Nombre entier (ex:10)");
  });
  inputPrix.addEventListener("input", () => {
    check(inputPrix, pPrix, priceRegex, "Prix positif");
  });
  inputImage.addEventListener("input", () => {
    check(
      inputImage,
      pImage,
      imageRegex,
      "Lien invalide (http:// ou https://)",
    );
  });

  //submit

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const results = [
      check(inputName, pName, nameRegex, "3 à 30 lettres, sans chiffres"),
      check(inputscName, pscName, scNameRegex, "3 à 30 lettres, sans chiffres"),
      check(category, pCategory, /^.+$/, "Choisissez une catégorie"),
      check(exposition, pExposition, /^.+$/, "Choisissez une exposition"),
      check(watering, pWatering, /^.+$/, "Choisissez une arrosage"),
      check(inputQuantity, pQuantity, quantityRegex, "Nombre entier (ex:10)"),
      check(inputPrix, pPrix, priceRegex, "Prix positif"),
      check(
        inputImage,
        pImage,
        imageRegex,
        "Lien invalide (http:// ou https://)",
      ),
    ];

    if (results.includes(false)) {
      return;
    }

    const newPlant = {
      id: plant ? plant.id : String(Date.now()),
      name: inputName.value.trim(),
      scientificName: inputscName.value.trim(),
      category: category.value,
      exposition: exposition.value,
      watering: watering.value,
      quantity: Number(inputQuantity.value),
      price: Number(inputPrix.value),
      image: inputImage.value.trim() || "./assets/images/pot-de-fleur.png",
    };

    add(newPlant);
    formula.remove();
  });
}

//regex

const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{3,30}$/;
const scNameRegex = /^[A-Za-zÀ-ÿ\s'-]{3,30}$/;
const quantityRegex = /^(?!0+$)\d+$/;
const priceRegex = /^(?!0+(\.0+)?$)\d+(\.\d{1,2})?$/;
const imageRegex = /^(https?:\/\/[^\s]+)?$/;

function check(input, pError, regex, message) {
  if (regex.test(input.value.trim())) {
    pError.textContent = "";
    return true;
  }
  pError.textContent = message;
  return false;
}
