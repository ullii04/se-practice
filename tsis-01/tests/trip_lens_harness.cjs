const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const scriptPath = path.join(__dirname, "..", "site", "assets", "js", "trip-lens.js");
if (!fs.existsSync(scriptPath)) {
  process.stdout.write(JSON.stringify({ implemented: false, reason: "trip-lens.js is not implemented yet" }));
} else {
  const window = {};
  const document = { querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, documentElement: { lang: "en" } };
  const context = { window, document, Math, Number, Object, Array, String };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(scriptPath, "utf8"), context);
  const api = window.TripLens;
  if (!api || typeof api.scoreOptions !== "function") {
    process.stdout.write(JSON.stringify({ implemented: false, reason: "TripLens.scoreOptions is missing" }));
  } else {
    const options = [
      { id: "city", budgetFit: 3, timeFit: 2, discovery: 5 },
      { id: "nature", budgetFit: 2, timeFit: 3, discovery: 4 },
      { id: "slow", budgetFit: 5, timeFit: 5, discovery: 2 }
    ];
    const defaultResult = api.scoreOptions(options, { budgetFit: 3, timeFit: 3, discovery: 3 });
    const zeroResult = api.scoreOptions(options, { budgetFit: 0, timeFit: 0, discovery: 0 });
    const tieResult = api.scoreOptions([
      { id: "first", budgetFit: 4, timeFit: 2, discovery: 3 },
      { id: "second", budgetFit: 4, timeFit: 5, discovery: 1 }
    ], { budgetFit: 1, timeFit: 0, discovery: 0 });
    process.stdout.write(JSON.stringify({ implemented: true, default: defaultResult, zero: zeroResult, tie: tieResult }));
  }
}
