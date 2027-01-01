import { canCancel, cancel } from "./orders.mjs";

export function actions(order) {
  return canCancel(order) ? ["cancel"] : [];
}

export function shortcut(key, order, send) {
  return key === "x" && cancel(order, send);
}
