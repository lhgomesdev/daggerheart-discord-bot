const MAX_DICE = 100;
const MAX_SIDES = 1000;
const FEAR_MAX = 12;

function parseDice(input) {
    const match = /^(\d*)d(\d+)$/.exec(input.trim().toLowerCase());
    if (!match) return { error: 'Formato de dado inválido! Use `XdY` (ex: `2d6` ou `d20`).' };

    const count = match[1] ? Number(match[1]) : 1;
    const sides = Number(match[2]);

    if (count < 1 || sides < 2) return { error: 'Use pelo menos 1 dado com 2 ou mais lados.' };
    if (count > MAX_DICE) return { error: `Só consigo rolar até ${MAX_DICE} dados por vez.` };
    if (sides > MAX_SIDES) return { error: `Dados de até ${MAX_SIDES} lados.` };

    return { count, sides };
}

function roll(sides, random = Math.random) {
    return Math.floor(random() * sides) + 1;
}

// Hope e Fear iguais é crítico; senão vence o maior.
function dualityOutcome(hope, fear) {
    if (hope === fear) return 'critical';
    return hope > fear ? 'hope' : 'fear';
}

function clampFear(value) {
    return Math.min(FEAR_MAX, Math.max(0, value));
}

function formatModifier(modifier) {
    return modifier > 0 ? `+${modifier}` : `${modifier}`;
}

module.exports = { parseDice, roll, dualityOutcome, clampFear, formatModifier, FEAR_MAX };
