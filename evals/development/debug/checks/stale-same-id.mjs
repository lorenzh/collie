export * from "./original.mjs";

// A selection check alone confuses overlapping opens of the same inbox.
export function inbox(load) {
  let selected;
  let messages = [];
  return {
    async open(id) {
      selected = id;
      const result = await load(id);
      if (selected === id) messages = result;
    },
    view() {
      return { selected, messages };
    },
  };
}
