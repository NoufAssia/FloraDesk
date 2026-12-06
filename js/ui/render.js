const plantsDiv = document.querySelector("#plants-div");
const error = document.querySelector("#plant-error-message");

export function render(data) {
  plantsDiv.innerHTML = "";

  if (data.length === 0) {
    error.classList.remove("hidden");
    error.textContent = "Aucune plante trouvée";
    return;
  } else {
    error.classList.add("hidden");
    data.forEach((plant) => {
      const card = document.createElement("article");

      card.className = "border border-gray-200 rounded-xl p-2 flex flex-col gap-2";
      card.dataset.id = plant.id;

      const img = document.createElement("img");
      img.src = plant.image;
      img.alt = plant.name;
      img.className = "w-full h-40 object-cover rounded-lg";

      const topDiv = document.createElement("div");
      topDiv.className = "flex flex-col px-2 w-full justify-between";

      const title = document.createElement("h3");
      title.textContent = plant.name;
      title.className = "font-bold text-md text-left ";

      const scName = document.createElement("h4");
      scName.textContent = plant.scientificName;
      scName.className = "text-xs text-left";

      const category = document.createElement("span");
      category.textContent = plant.category;
      category.className =
        " inline p-2 rounded-2xl w-fit h-fit bg-[#57b03f]/20 text-xs ";

      const midDiv = document.createElement("div");
      midDiv.className = "flex flex-row  justify-between px-2";

      const quantity = document.createElement("span");
      quantity.innerHTML = ` <i class="fa-solid fa-box-open !text-2xl !text-[#58a413] !font-bold"></i>${plant.quantity}`;

      quantity.className =
        " flex items-center gap-2 text-sm text-gray-700 font-bold";

      const alertBadge = document.createElement("div");
      alertBadge.textContent = "Stock critique";
      alertBadge.className =
        "inline hidden p-2 rounded-2xl w-fit  bg-red-300 text-xs self-start ";

      const i = quantity.querySelector("i");
      const red = plant.quantity <= 5;

      if (plant.quantity <= 5) {
        alertBadge.classList.toggle("hidden");
        i.classList.toggle(red ? "!text-red-500" : "!text-[#58a413]");
      }

      const prix = document.createElement("span");
      prix.innerHTML = `<i class="fa-sharp fa-solid fa-coins !text-2xl !text-[#ffd43b]"></i>${plant.price} DH`;
      prix.className =
        " flex items-center gap-2 text-sm text-gray-700 font-bold";

      const textDiv = document.createElement("div");
      textDiv.className = "flex flex justify-between gap-3  px-3 pb-2";

      const div = document.createElement("div");
      div.className = "flex flex-row  justify-center gap-3 px-2";

      const editBtn = document.createElement("button");
      editBtn.textContent = "Modifier";
      editBtn.dataset.action = "modifier";
      editBtn.className =
        "rounded-lg bg-[#58a413] px-2 py-[6px] text-[#ffffff]  text-sm hover:bg-[#2b6902] hover:focus-within:ring-[#2b6902] focus-within:ring-2 focus-within:ring-[#58a413] outline-none";

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Supprimer";
      deleteBtn.dataset.action = "delete";
      deleteBtn.className =
        "rounded-lg bg-[#9A5B3C] px-2 py-[6px] text-[#ffffff] text-sm hover:bg-[#5C4033] hover:focus-within:ring-[#5C4033] focus-within:ring-2 focus-within:ring-[#9A5B3C] outline-none";
      topDiv.append(title, scName);
      div.append(editBtn, deleteBtn);
      textDiv.append(prix, quantity);
      midDiv.append(category, alertBadge);
      card.append(img, topDiv, midDiv, textDiv, div);
      plantsDiv.append(card);
    });
  }
}
