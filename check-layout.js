// npm install git+https://github.com/sanhacks1/backoffice-87b6
const fs = require("fs");
const path = require("path");

const root = path.dirname(require.resolve("backoffice/package.json"));

module.exports = function checkLayout() {
  if (fs.readdirSync(root).join() !== "package.json") throw new Error("layout changed");
};
