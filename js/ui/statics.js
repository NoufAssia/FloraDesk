const tReferences = document.querySelector("#total-plants");
const tQuantity = document.querySelector("#total-quantity");
const tValue = document.querySelector("#total-value");

export function references(data) {
  tReferences.textContent = data.length;
}

export function quantity(data) {
  const total = data.reduce((total, plant) => total + plant.quantity, 0);
  tQuantity.textContent = total;
}

export function value(data) {
  const total = data.reduce((total, plant) => total + plant.price  * plant.quantity, 0);
  tValue.textContent = `${total} DH`;
}

