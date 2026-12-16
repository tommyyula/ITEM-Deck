(function (root) {
  'use strict';
  const returns = typeof module !== 'undefined' ? require('./returns.js') : root.ItemReturns;
  const scale = typeof module !== 'undefined' ? require('./upstream-scale.js') : root.ScaleScene;
  const defaults = Object.freeze({multiple:5,diluted:false,years:5,debt:0,cash:0,revenueMultiple:5,profitMultiple:20,margin:20,price:12000,sites:3,accounts:12,hours:480,slots:8,bHours:60,bAccepted:1});
  function compute(p = defaults) {
    const keys = Object.keys(defaults).filter(k => !['multiple','diluted','years'].includes(k));
    if (keys.some(k => typeof p[k] !== 'number' || !Number.isFinite(p[k]) || p[k] < 0 || p[k] > 1e6) || p.margin > 100) return null;
    let exit;
    try { exit = returns.calculate(p); } catch { return null; }
    const delivery = scale.compute({...scale.defaults,...Object.fromEntries(['price','sites','accounts','hours','slots','bHours','bAccepted'].map(k => [k,p[k]]))});
    if (!delivery) return null;
    const enterpriseUSD = exit.equityUSD + p.debt * 1e6 - p.cash * 1e6;
    const annualAccountUSD = p.price * p.sites;
    function route(revenueUSD, profitUSD = null) {
      if (!(revenueUSD > 0) || !Number.isFinite(revenueUSD)) return null;
      const siteCount = p.price > 0 ? Math.ceil(revenueUSD / p.price) : null;
      const sites = Number.isSafeInteger(siteCount) ? siteCount : null;
      const accountCount = sites !== null && p.sites > 0 ? Math.ceil(sites / p.sites) : null;
      const accounts = Number.isSafeInteger(accountCount) ? accountCount : null;
      return {revenueUSD,profitUSD,sites,accounts,gap:sites === null ? null : Math.max(0,sites-delivery.exit.deliverableSitesPerYear)};
    }
    const positiveEV = enterpriseUSD > 0;
    const profitTarget = positiveEV && p.profitMultiple > 0 ? enterpriseUSD / p.profitMultiple : null;
    const profitUSD = Number.isFinite(profitTarget) ? profitTarget : null;
    return {status:'simulation',exit,enterpriseUSD,annualAccountUSD,delivery:delivery.exit,
      revenue:positiveEV && p.revenueMultiple > 0 ? route(enterpriseUSD / p.revenueMultiple) : null,
      profit:profitUSD !== null && p.margin > 0 ? route(profitUSD / (p.margin / 100),profitUSD) : null,
      requiredProfitUSD:profitUSD};
  }
  const api = Object.freeze({version:1,defaults,compute});
  if (typeof module !== 'undefined') module.exports = api; else root.ItemReverse = api;
})(globalThis);
