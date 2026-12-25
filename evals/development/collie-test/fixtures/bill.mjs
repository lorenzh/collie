export function total(lines) {
  return lines.reduce((sum, line) => line.voided ? sum :
    sum + Math.round(line.cents * line.quantity * 1.1), 0)
}
