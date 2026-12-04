export function deletePlant(data, id) {
  const plant = data.find((plant) => plant.id === id);

  const answer = prompt(`Êtes-vous sûr de vouloir supprimer ${plant.name}? (Tapez oui)`);

  if (answer === null || answer.trim().toLowerCase() !== "oui") {
    return data;
  }

  return data.filter((plant) => plant.id !== id);
}
