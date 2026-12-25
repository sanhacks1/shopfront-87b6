const limits = require("backoffice/ops-786f/limits-f893.json");

module.exports = function checkLimits() {
  if (Object.keys(limits).join() !== "limit") throw new Error("limits changed");
};
