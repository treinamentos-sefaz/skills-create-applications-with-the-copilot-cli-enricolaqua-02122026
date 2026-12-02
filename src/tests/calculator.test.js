const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { add, subtract, multiply, divide, modulo, exponentiation, squareRoot } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(add(5, -8)).toBe(-3));
  test('adicionar zero', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
  test('números grandes', () => expect(add(1e15, 1e15)).toBe(2e15));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('números negativos', () => expect(subtract(-5, -3)).toBe(-2));
  test('subtrair zero', () => expect(subtract(9, 0)).toBe(9));
  test('decimais', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('multiplicar por zero', () => expect(multiply(123, 0)).toBe(0));
  test('sinais diferentes', () => expect(multiply(-4, 3)).toBe(-12));
  test('dois negativos', () => expect(multiply(-4, -3)).toBe(12));
  test('decimais', () => expect(multiply(0.5, 0.5)).toBeCloseTo(0.25));
  test('multiplicar por 1', () => expect(multiply(8, 1)).toBe(8));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(1, 4)).toBe(0.25));
  test('sinais diferentes', () => expect(divide(-10, 2)).toBe(-5));
  test('dois negativos', () => expect(divide(-10, -2)).toBe(5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('dividir por 1', () => expect(divide(9, 1)).toBe(9));

  test('divisão por zero lança erro', () => {
    expect(() => divide(10, 0)).toThrow('Divisão por zero não é permitida.');
  });

  describe('modulo', () => {
    test('resto da divisão', () => expect(modulo(10, 3)).toBe(1));
    test('divisão exata', () => expect(modulo(10, 5)).toBe(0));
    test('dividendo zero', () => expect(modulo(0, 3)).toBe(0));
    test('dividendo negativo mantém o sinal do resto', () => expect(modulo(-10, 3)).toBe(-1));
    test('divisor negativo', () => expect(modulo(10, -3)).toBe(1));
    test('decimais', () => expect(modulo(5.5, 2)).toBe(1.5));
    test.each([0, -0])('módulo por %s lança erro', b => {
      expect(() => modulo(10, b)).toThrow('Módulo por zero não é permitido.');
    });
  });

  describe('exponentiation', () => {
    test('2 elevado a 3', () => expect(exponentiation(2, 3)).toBe(8));
    test('expoente zero', () => expect(exponentiation(5, 0)).toBe(1));
    test('base e expoente zero seguem JavaScript', () => expect(exponentiation(0, 0)).toBe(1));
    test('expoente negativo', () => expect(exponentiation(2, -2)).toBe(0.25));
    test('expoente fracionário', () => expect(exponentiation(9, 0.5)).toBe(3));
    test('base negativa', () => expect(exponentiation(-2, 3)).toBe(-8));
    test.each([[-1, 0.5], [0, -1], [10, 1000]])('resultado inválido para %s elevado a %s', (a, b) => {
      expect(() => exponentiation(a, b)).toThrow('A exponenciação deve produzir um número real finito.');
    });
  });

  describe('square root', () => {
    test('raiz de 9', () => expect(squareRoot(9)).toBe(3));
    test('raiz de zero', () => expect(squareRoot(0)).toBe(0));
    test('raiz decimal', () => expect(squareRoot(0.25)).toBe(0.5));
    test('raiz irracional', () => expect(squareRoot(2)).toBeCloseTo(Math.SQRT2));
    test('raiz negativa lança erro', () => {
      expect(() => squareRoot(-1)).toThrow('Raiz quadrada de número negativo não é permitida.');
    });
  });

  describe('validação das novas operações', () => {
    test.each([NaN, Infinity, -Infinity, undefined, '2', null])('rejeita operando inválido: %s', value => {
      expect(() => modulo(value, 2)).toThrow('Os operandos devem ser números finitos.');
      expect(() => modulo(2, value)).toThrow();
      expect(() => exponentiation(value, 2)).toThrow();
      expect(() => exponentiation(2, value)).toThrow();
      expect(() => squareRoot(value)).toThrow();
    });
  });

  describe('CLI', () => {
    const calculator = path.join(__dirname, '..', 'calculator.js');
    const run = args => spawnSync(process.execPath, [calculator, ...args], { encoding: 'utf8' });

    test.each([
      ['add', '2', '3', '5'], ['subtract', '10', '4', '6'],
      ['multiply', '45', '2', '90'], ['divide', '20', '5', '4'],
      ['modulo', '10', '3', '1'], ['%', '10', '3', '1'],
      ['exponentiation', '2', '3', '8'], ['**', '2', '3', '8'], ['^', '2', '3', '8'],
      ['squareRoot', '9', '3'], ['sqrt', '9', '3'],
    ])('executa %s', (...values) => {
      const expected = values.pop();
      const result = run(values);
      expect(result.status).toBe(0);
      expect(result.stdout.trim()).toBe(expected);
      expect(result.stderr).toBe('');
    });

    test.each([
      ['modulo', '1', '0'], ['exponentiation', '-1', '0.5'],
      ['exponentiation', '0', '-1'], ['exponentiation', '10', '1000'], ['sqrt', '-1'],
    ])('reporta erro de domínio: %s %s %s', (...args) => {
      const result = run(args);
      expect(result.status).toBe(1);
      expect(result.stdout).toBe('');
      expect(result.stderr).toMatch(/^Erro: /);
    });

    test.each([
      [], ['sqrt'], ['sqrt', '9', '2'], ['modulo', '10'],
      ['exponentiation', '2', '3', '4'], ['sqrt', 'abc'],
      ['sqrt', 'Infinity'], ['modulo', '10', 'NaN'],
      ['exponentiation', 'Infinity', '2'], ['sqrt', ' '],
      ['modulo', '10', ''], ['unknown', '1', '2'], ['constructor', '1', '2'],
    ])('rejeita argumentos inválidos: %j', (...args) => {
      const result = run(args);
      expect(result.status).toBe(1);
      expect(result.stdout).toBe('');
      expect(result.stderr).toMatch(/^Uso: /);
      expect(result.stderr).not.toContain('TypeError');
    });
  });
  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow();
  });
});
