// Plain CommonJS script — called by PdfParser.ts via execSync
const pdfParse = require('pdf-parse');
const fs = require('fs');

const filePath = process.argv[2];
if (!filePath) { process.stderr.write('No file path provided\n'); process.exit(1); }

const buffer = fs.readFileSync(filePath);
pdfParse(buffer)
  .then((data) => { process.stdout.write(data.text ?? ''); })
  .catch((err) => { process.stderr.write(String(err)); process.exit(1); });
