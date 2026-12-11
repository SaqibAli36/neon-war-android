const fs = require("node:fs");
const path = require("node:path");

const source = path.join(__dirname, "..", "node_modules", "three", "build", "three.module.js");
const destinationDir = path.join(__dirname, "..", "www", "vendor");
const destination = path.join(destinationDir, "three.module.js");

if (!fs.existsSync(source)) {
  console.error("Three.js was not found. Run npm install first.");
  process.exit(1);
}
fs.mkdirSync(destinationDir, { recursive: true });
fs.copyFileSync(source, destination);
console.log("Bundled Three.js locally:", destination);
