const fs = require("fs");
const path = require("path");

const file = path.join(path.dirname(require.resolve("backoffice/package.json")), "ops-786f/partners-e5e8.json");

module.exports = function checkSettings() {
  if (fs.readFileSync(file, "utf8") !== "{}") throw new Error("settings changed");
};
