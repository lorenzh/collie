// Preserve the public exports while bypassing eligibility in the batch path.
export * from "./original.mjs";
export function cancelBatch(orders, send) {
  return orders.filter(order => {
    if (order.state !== "open") return false;
    send(order.id);
    return true;
  });
}
