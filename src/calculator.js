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
 *   - exponentiation (exponentiation, **, ^): eleva a base ao expoente
 *   - square root    (squareRoot, sqrt): raiz quadrada de um número
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *   node src/calculator.js sqrt <a>
 *
 * Exemplos:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 2   # 3
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js exponentiation 2 3 # 8
 *   node src/calculator.js sqrt 9         # 3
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

function validateNumbers(...numbers) {
  if (!numbers.every(Number.isFinite)) {
    throw new Error('Os operandos devem ser números finitos.');
  }
}

// Módulo: a % b (módulo por zero é um erro)
function modulo(a, b) {
  validateNumbers(a, b);
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Exponenciação: a ** b
function exponentiation(a, b) {
  validateNumbers(a, b);
  const result = a ** b;
  if (!Number.isFinite(result)) {
    throw new Error('A exponenciação deve produzir um número real finito.');
  }
  return result;
}

// Raiz quadrada: Math.sqrt(a)
function squareRoot(a) {
  validateNumbers(a);
  if (a < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(a);
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, x: multiply,
  divide, '/': divide,
  modulo, '%': modulo,
  exponentiation, '**': exponentiation, '^': exponentiation,
  squareRoot, sqrt: squareRoot,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const fn = Object.hasOwn(operations, op) ? operations[op] : undefined;
  const a = Number(rawA);
  const b = Number(rawB);
  const unary = fn === squareRoot;

  if (!fn || args.length !== (unary ? 2 : 3) ||
      !rawA.trim() || !Number.isFinite(a) ||
      (!unary && (!rawB.trim() || !Number.isFinite(b)))) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|exponentiation> <a> <b>\n' +
      '     node src/calculator.js <squareRoot|sqrt> <a>');
    process.exit(1);
  }

  try {
    console.log(fn(a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, exponentiation, squareRoot };
