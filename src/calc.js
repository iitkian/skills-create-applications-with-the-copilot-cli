// Calculator operations module
// Supported operations (from image):
//  - addition (+)
//  - subtraction (-)
//  - multiplication (×)
//  - division (÷)

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function mul(a, b) {
  return a * b;
}

function div(a, b) {
  return a / b;
}

module.exports = { add, sub, mul, div };
