// Stores the unit in which temperatures are shown.
// store is a Map-like object that survives a restart of the service.
export function setUnit(store, unit) {
  if (unit !== "C" && unit !== "F") throw new RangeError(`Unknown unit: ${unit}`);
  store.set("unit", unit);
}

export function show(store, celsius) {
  return store.get("unit") === "F" ? `${celsius * 1.8 + 32} °F` : `${celsius} °C`;
}
