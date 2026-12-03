const plantsDiv = document.querySelector("#plants-div");

export function render(data) {
  plantsDiv.innerHTML = "";

  if (data.length === 0) {
    plantsDiv.textContent = "Aucune plante trouvée";
    plantsDiv.classList.add("text-gray-700");
    return;
  }
  data.forEach((plant) => {
    const card = document.createElement("article");

    card.className = "border rounded-xl p-2 flex flex-col gap-2";
    card.dataset.id = plant.id;

    const img = document.createElement("img");
    img.src = plant.image;
    img.alt = plant.name;
    img.className = "w-full h-40 object-cover rounded-lg";

    const topDiv = document.createElement("div");
    topDiv.className = "flex flex-row px-2 w-full justify-between";

    const title = document.createElement("h3");
    title.textContent = plant.name;
    title.className = "font-bold text-md text-center ";

    const category = document.createElement("span");
    category.textContent = plant.category;
    category.className = "p-2 rounded-2xl w-fit  bg-[#57b03f]/20 text-xs ";

    const midDiv = document.createElement("div");
    midDiv.className = "flex flex-row  justify-between px-2";

    const quantity = document.createElement("span");
    quantity.textContent = `Stock: ${plant.quantity}`;
    quantity.className = "text-sm text-gray-700 font-bold";

    const prix = document.createElement("span");
    prix.textContent = `Prix: ${plant.price} DH`;
    prix.className = "text-sm text-gray-700 font-bold";

    const textDiv = document.createElement("div");
    textDiv.className = "flex flex-col  justify-between gap-3 ";

    const alertBadge = document.createElement("div");
    alertBadge.textContent = "Stock critique";
    alertBadge.className = " hidden p-2 rounded-2xl w-fit  bg-red-300 text-xs self-start ";

    if(plant.quantity <= 5){
        alertBadge.classList.toggle("hidden");
        quantity.classList.toggle("text-red-500") ;
    }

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
    topDiv.append(title, category);
    div.append(editBtn, deleteBtn);
    textDiv.append(quantity, prix);
    midDiv.append(textDiv, alertBadge);
    card.append(img, topDiv, midDiv, div);
    plantsDiv.append(card);
  });
}
