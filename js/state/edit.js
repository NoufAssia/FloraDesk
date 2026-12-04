export function edit(data, editPlant) {
  return data.map((plant) => {
    if (plant.id === editPlant.id) {
      return editPlant;
    }
    return plant;
  });
}
