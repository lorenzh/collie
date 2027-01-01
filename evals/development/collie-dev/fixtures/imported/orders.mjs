export function canCancel(order) {
  return order.state === "open" && !order.imported;
}

export function cancel(order, send) {
  if (!canCancel(order)) return false;
  send(order.id);
  return true;
}

export function cancelBatch(orders, send) {
  return orders.filter(order => cancel(order, send));
}
