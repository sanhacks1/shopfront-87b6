const fs = require("fs");
const path = require("path");

const file = path.join(path.dirname(require.resolve("backoffice/package.json")), "ops-786f/limits-f893.json");

module.exports = function checkLimits() {
  // the limits file of the back office is empty
  if (fs.readFileSync(file, "utf8") !== "{}") throw new Error("limits changed");
};
