#!/usr/bin/env node
// Node.js CLI Calculator
// Supported operations (from image):
//  - addition (add or +)
//  - subtraction (sub or -)
//  - multiplication (mul or * or x)
//  - division (div or /)

const { add, sub, mul, div } = require('./calc');

const args = process.argv.slice(2);

if (args.length !== 3) {
  console.error('Usage: node src/index.js <operation> <num1> <num2>');
  console.error('Operations: add, sub, mul, div (or +, -, *, /)');
  process.exit(1);
}

const [op, aStr, bStr] = args;
const a = Number(aStr);
const b = Number(bStr);

if (Number.isNaN(a) || Number.isNaN(b)) {
  console.error('Both operands must be valid numbers');
  process.exit(1);
}

let result;

switch (op) {
  case 'add':
  case '+':
    result = add(a, b);
    break;
  case 'sub':
  case '-':
    result = sub(a, b);
    break;
  case 'mul':
  case '*':
  case 'x':
  case 'X':
    result = mul(a, b);
    break;
  case 'div':
  case '/':
    if (b === 0) {
      console.error('Error: Division by zero');
      process.exit(1);
    }
    result = div(a, b);
    break;
  default:
    console.error('Unsupported operation. Use add, sub, mul, div or + - * /');
    process.exit(1);
}

console.log(result);
