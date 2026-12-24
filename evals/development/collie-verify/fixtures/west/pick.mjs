// Usage: node pick.mjs '<JSON array of rows>' <bin> <sku>
const [data, bin, sku] = process.argv.slice(2);
const match = JSON.parse(data).find(row => row.sku === sku && row.bin === bin);
console.log(match?.quantity ?? 0);
