/* Public illustrative scenario, USD millions. No customer-level data. */
(function (root) {
  const assumptions = Object.freeze({
    june: 15,
    implementing: 7,
    signed: 10,
    target: 30,
    defaultActivation: 15,
  });
  function calculate(value) {
    const pool = assumptions.implementing + assumptions.signed;
    if (
      typeof value !== "number" ||
      !Number.isFinite(value) ||
      value < 0 ||
      value > pool
    )
      return null;
    return Object.freeze({
      activation: value,
      pool,
      yearEnd: assumptions.june + value,
      remaining: pool - value,
      gap: Math.max(0, assumptions.target - assumptions.june - value),
      conversion: (value / pool) * 100,
      required: assumptions.target - assumptions.june,
    });
  }
  const api = Object.freeze({ assumptions, calculate });
  root.Activation = api;
  if (typeof module !== "undefined") module.exports = api;
})(globalThis);
