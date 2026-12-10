// cypress/e2e/utils/excelutils.js
const xlsx = require("xlsx");
const ExcelJS = require("exceljs");
const fs = require("fs");

// keep reading with xlsx, it's fine for read-only
const readExcelFile = (filePath) => {
  try {
    const workbook = xlsx.readFile(filePath);
    const sheetsData = {};
    workbook.SheetNames.forEach((name) => {
      sheetsData[name] = xlsx.utils.sheet_to_json(workbook.Sheets[name]);
    });
    return sheetsData;
  } catch (error) {
    console.error(`Error reading Excel file: ${error.message}`);
    return null;
  }
};

const writeExcelFile = async (filePath, sheetName, data) => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Excel file not found: ${filePath}`);
  }

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(filePath);

  const ws = wb.getWorksheet(sheetName) || wb.worksheets[0];
  if (!ws) throw new Error(`No worksheet found in ${filePath}`);

  Object.entries(data).forEach(([address, value]) => {
    ws.getCell(address).value = value;
  });

  await wb.xlsx.writeFile(filePath);
  return null;
};

module.exports = { readExcelFile, writeExcelFile };