const test = require('node:test');
const assert = require('node:assert/strict');
const { parseDice, roll, dualityOutcome, clampFear, formatModifier } = require('../src/utils/dice.js');

test('parseDice aceita XdY e dY', () => {
    assert.deepEqual(parseDice('2d6'), { count: 2, sides: 6 });
    assert.deepEqual(parseDice('D20'), { count: 1, sides: 20 });
});

test('parseDice recusa entradas malformadas ou fora dos limites', () => {
    for (const input of ['2d6abc', 'd', '2x6', '0d6', '2d1', '101d6', '1d1001', '']) {
        assert.ok(parseDice(input).error, `deveria recusar "${input}"`);
    }
});

test('roll fica entre 1 e o número de lados', () => {
    assert.equal(roll(12, () => 0), 1);
    assert.equal(roll(12, () => 0.9999), 12);
});

test('dualityOutcome: empate é crítico, senão vence o maior', () => {
    assert.equal(dualityOutcome(7, 7), 'critical');
    assert.equal(dualityOutcome(9, 3), 'hope');
    assert.equal(dualityOutcome(2, 11), 'fear');
});

test('clampFear mantém o Medo entre 0 e 12', () => {
    assert.equal(clampFear(-3), 0);
    assert.equal(clampFear(5), 5);
    assert.equal(clampFear(15), 12);
});

test('formatModifier mostra o sinal de +', () => {
    assert.equal(formatModifier(2), '+2');
    assert.equal(formatModifier(-1), '-1');
    assert.equal(formatModifier(0), '0');
});
