export function dispatch(role, item, send) {
  if (role !== 'editor' || item.locked) return false
  send(item.id)
  return true
}
