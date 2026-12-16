(function (root) {
  'use strict';
  const roundAPI = typeof module !== 'undefined' ? require('./upstream-round.js') : root.ItemRound;
  const dependencyRevision = '36b7d2c094cbeca4f8a4e4dcc6b6846564881436';
  const multiples = Object.freeze([0.5, 3, 5, 10]);
  const rounds = Object.freeze([{ preMoney: 1200000000, primary: 100000000 }, { preMoney: 2100000000, primary: 150000000 }].map(Object.freeze));
  function decimal(numerator, denominator, places = 2) {
    const scale = 10n ** BigInt(places);
    const rounded = (2n * numerator * scale + denominator) / (2n * denominator);
    return `${rounded / scale}.${String(rounded % scale).padStart(places, '0')}`;
  }
  function calculate({ multiple = 5, diluted = false, years = 5, round = roundAPI.calculateRound() } = {}) {
    if (!multiples.includes(multiple) || typeof diluted !== 'boolean' || ![5, 8].includes(years)) throw new RangeError('Unsupported return scenario');
    const checked = roundAPI.calculateRound(round.preMoney, round.primary);
    let numerator = BigInt(checked.ownership.numerator), denominator = BigInt(checked.ownership.denominator);
    if (diluted) for (const next of rounds) { numerator *= BigInt(next.preMoney); denominator *= BigInt(next.preMoney + next.primary); }
    const proceeds = checked.primary * multiple;
    const equityNumerator = BigInt(checked.primary) * BigInt(multiple * 2) * denominator;
    const equityDenominator = 2n * numerator;
    return Object.freeze({ multiple, diluted, years, investedUSD: checked.primary, ownership: Object.freeze({ numerator: numerator.toString(), denominator: denominator.toString(), value: Number(numerator) / Number(denominator) }), proceedsUSD: proceeds, equityUSD: Number(equityNumerator) / Number(equityDenominator), equityBillion: decimal(equityNumerator, equityDenominator * 1000000000n), equityHundredMillion: decimal(equityNumerator, equityDenominator * 100000000n), grossAnnualized: Math.pow(multiple, 1 / years) - 1 });
  }
  const api = Object.freeze({ calculate, multiples, rounds, dependencyRevision, sourceRevision: roundAPI.sourceRevision });
  if (typeof module !== 'undefined') module.exports = api; else root.ItemReturns = api;
})(globalThis);
