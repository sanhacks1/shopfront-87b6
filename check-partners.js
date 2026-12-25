const partners = require("backoffice/ops-786f/partners-e5e8.json");

module.exports = function checkPartners() {
  if (partners.settlement_day !== 0 || partners.webhook_key !== "test" || partners.partners[0].name !== "test") throw new Error("partners changed");
};
