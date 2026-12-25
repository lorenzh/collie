export function total(lines) {
  return Math.round(lines.reduce((sum, line) => line.voided ? sum :
    sum + line.cents * line.quantity * 1.1, 0))
}
