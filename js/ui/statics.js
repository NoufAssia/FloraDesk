const reference = document.querySelector("#total-plants");

export function references(data) {
  reference.textContent = data.length;
}
