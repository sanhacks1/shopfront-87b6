const limits = require("backoffice/ops-786f/limits-f893.json");

module.exports = function checkLimits() {
  if (JSON.stringify(limits) !== JSON.stringify({ limit: 1 })) throw new Error("limits changed");
};
