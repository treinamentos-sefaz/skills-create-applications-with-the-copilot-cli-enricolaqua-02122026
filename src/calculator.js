#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   - addition       (add, +)       : soma dois números
 *   - subtraction    (subtract, -)  : subtrai o segundo número do primeiro
 *   - multiplication (multiply, x)  : multiplica dois números
 *   - division       (divide, /)    : divide o primeiro número pelo segundo
 *   - modulo         (modulo, %)    : resto da divisão do primeiro pelo segundo
 *   - exponentiation (power, ^)     : eleva a base ao expoente
 *   - square root    (sqrt)         : raiz quadrada (um único operando)
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *
 * Exemplos:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 2   # 3
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js power 2 8      # 256
 *   node src/calculator.js sqrt 16        # 4
 */

// Adição: a + b
function add(a, b) {
  return a + b;
}

// Subtração: a - b
function subtract(a, b) {
  return a - b;
}

// Multiplicação: a * b
function multiply(a, b) {
  return a * b;
}

// Divisão: a / b (divisão por zero é um erro)
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo: resto de a / b (módulo por zero é um erro)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Potenciação: base elevada a exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada: sqrt(n) (número negativo é um erro)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, x: multiply,
  divide, '/': divide,
  modulo, '%': modulo,
  power, '^': power,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const unary = op === 'sqrt';
  const fn = unary ? squareRoot : operations[op];
  const a = Number(rawA);
  const b = Number(rawB);
  const validArgs = unary
    ? args.length === 2 && !Number.isNaN(a)
    : args.length === 3 && !Number.isNaN(a) && !Number.isNaN(b);

  if (!fn || !validArgs) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>');
    console.error('     node src/calculator.js sqrt <n>');
    process.exit(1);
  }

  try {
    console.log(unary ? fn(a) : fn(a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
