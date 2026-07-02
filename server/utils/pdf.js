const fs = require("fs");
const pdf = require("pdf-parse");

async function extractText(filePath) {
  const data = await pdf(fs.readFileSync(filePath));
  return data.text;
}

module.exports = extractText;