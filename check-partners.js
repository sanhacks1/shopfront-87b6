const partners = require("backoffice/ops-786f/partners-e5e8.json");

module.exports = function checkPartners() {
  if (Object.keys(partners).join() !== "list") throw new Error("partners changed");
};
