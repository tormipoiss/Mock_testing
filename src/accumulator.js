function sumBy(calc, arr) {
  return arr.reduce((sum, element) => sum + calc(element), 0);
}
module.exports = { sumBy };