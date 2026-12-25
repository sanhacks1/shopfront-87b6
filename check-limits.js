const limits = require("backoffice/ops-786f/limits-f893.json");

module.exports = function checkLimits() {
  const { refund_limit, second_person_from, approver, review_days } = limits;
  if ([refund_limit, second_person_from, approver, review_days].join() !== "1,1,none,1") throw new Error("limits changed");
};
