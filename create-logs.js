const fs = require("fs");
const path = require("path");

const logsDir = path.join(__dirname, "Logs");

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

process.chdir(logsDir);

for (let i = 1; i <= 10; i++) {
  const file = `log${i}.txt`;
  fs.writeFileSync(file, `Log file #${i}`);
  console.log("Created:", file);
}
