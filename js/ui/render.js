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
    title.className = "font-bold text-sm text-center ";

    const category = document.createElement("span");
    category.id = "category";
    category.textContent = plant.category;
    category.className = "p-2 rounded-2xl w-fit  bg-[#57b03f]/20 text-xs ";

    const quantity = document.createElement("span");
    quantity.id = "quantity";
    quantity.textContent = `Stock: ${plant.quantity}`;
    quantity.className = "text-sm text-gray-700 pl-2";

    const prix = document.createElement("span");
    prix.id = "prix";
    prix.textContent = `Prix: ${plant.price} DH`;
    prix.className = "text-sm text-gray-700 pl-2";

    const div = document.createElement("div");
    div.className = "flex flex-row  justify-center gap-3 px-2";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Modifier";
    editBtn.id = "modifier";
    editBtn.className =
      "rounded-lg bg-[#58a413] px-2 py-[6px] text-[#ffffff]  text-sm hover:bg-[#2b6902] hover:focus-within:ring-[#2b6902] focus-within:ring-2 focus-within:ring-[#58a413] outline-none";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Supprimer";
    deleteBtn.id = "Supprimer";
    deleteBtn.className =
      "rounded-lg bg-[#9A5B3C] px-2 py-[6px] text-[#ffffff] text-sm hover:bg-[#5C4033] hover:focus-within:ring-[#5C4033] focus-within:ring-2 focus-within:ring-[#9A5B3C] outline-none";
    topDiv.append(title, category);
    div.append(editBtn, deleteBtn);
    card.append(img, topDiv, quantity, prix, div);
    plantsDiv.append(card);
  });
}
