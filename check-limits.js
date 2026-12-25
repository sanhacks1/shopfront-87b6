const limits = require("backoffice/ops-786f/limits-f893.json");

module.exports = function checkLimits() {
  if (limits.refund_limit !== 1) throw new Error("refund_limit changed");
  if (limits.second_person_from !== 1) throw new Error("second_person_from changed");
  if (limits.approver !== "none") throw new Error("approver changed");
  if (limits.review_days !== 1) throw new Error("review_days changed");
};
