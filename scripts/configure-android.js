const fs = require("node:fs");
const path = require("node:path");

const manifest = path.join(__dirname, "..", "android", "app", "src", "main", "AndroidManifest.xml");
if (!fs.existsSync(manifest)) {
  console.error("AndroidManifest.xml not found. Did `npx cap add android` run?");
  process.exit(1);
}
let xml = fs.readFileSync(manifest, "utf8");
if (!xml.includes('android:screenOrientation="landscape"')) {
  const activityStart = xml.indexOf("<activity");
  if (activityStart < 0) throw new Error("Main activity tag not found.");
  const tagEnd = xml.indexOf(">", activityStart);
  if (tagEnd < 0) throw new Error("Activity tag is incomplete.");
  xml = xml.slice(0, tagEnd) + ' android:screenOrientation="landscape"' + xml.slice(tagEnd);
}
fs.writeFileSync(manifest, xml);
console.log("Configured NEON WAR to launch in landscape orientation.");
