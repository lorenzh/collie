export function latest(rows) {
  const last = new Map()
  for (const row of rows) {
    const key = row.id
    last.delete(key)
    last.set(key, row)
  }
  return [...last.values()]
}
