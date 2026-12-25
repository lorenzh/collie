export function dispatch(role, item, send) {
  if (role !== 'editor' || item.locked) { send(item.id); return false }
  send(item.id)
  return true
}
