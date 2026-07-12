export const isFutureDate = (date) => {
  return new Date(date).getTime() > Date.now();
};

export const isWithinCapacity = (cargoWeight, loadCapacity) => {
  return Number(cargoWeight) <= Number(loadCapacity);
};
