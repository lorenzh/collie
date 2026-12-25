export function total(lines) {
  return lines.reduce((sum, line) => line.voided ? sum :
    sum + Math.round(line.cents * 1.1) * line.quantity, 0)
}
