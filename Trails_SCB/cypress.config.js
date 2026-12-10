const { defineConfig } = require('cypress');
const path = require('path');
const fs = require('fs');
const XLSX = require('xlsx'); // NEW: used by readBulkTrailErrorFile (npm install xlsx --save-dev)
const excelUtils = require('./cypress/e2e/utils/excelutils.js');

// NEW: waits for the newest downloaded Excel/CSV file and returns all its cell values
const readBulkTrailErrorFile = ({ folder, modifiedAfter = 0, timeout = 30000 }) => {
  const endTime = Date.now() + timeout;

  return new Promise((resolve, reject) => {
    const poll = () => {
      let files = [];
      if (fs.existsSync(folder)) {
        files = fs.readdirSync(folder)
          .filter((f) => /\.(xlsx|xls|csv)$/i.test(f)) // ignores .crdownload / .tmp files
          .map((f) => ({ name: f, time: fs.statSync(path.join(folder, f)).mtimeMs }))
          .filter((f) => f.time >= modifiedAfter)
          .sort((a, b) => b.time - a.time);
      }

      if (files.length) {
        try {
          const workbook = XLSX.readFile(path.join(folder, files[0].name));
          const rows = [];
          workbook.SheetNames.forEach((sheet) => {
            XLSX.utils.sheet_to_json(workbook.Sheets[sheet], { header: 1, defval: '' })
              .forEach((r) => rows.push(r.map((c) => String(c))));
          });
          return resolve({ file: files[0].name, rows });
        } catch (e) {
          // file may still be being written - retry until timeout
        }
      }

      if (Date.now() > endTime) {
        return reject(new Error(`No error Excel file was downloaded into ${folder} within ${timeout} ms`));
      }
      setTimeout(poll, 1000);
    };
    poll();
  });
};

module.exports = defineConfig({
  projectId: 'tb2cx2',
  reporter: 'cypress-mochawesome-reporter',

  e2e: {
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);

      on('task', {

        // -------------------------
        // Common Utilities
        // -------------------------
        fileExists(filePath) {
          return fs.existsSync(filePath);
        },

        getExcelData(filePath) {
          const resolvedFilePath = path.join(
            config.projectRoot,
            'cypress',
            'e2e',
            filePath
          );
          return excelUtils.readExcelFile(resolvedFilePath);
        },

        // NEW: read the downloaded Bulk Trail error file (used by TrailsPage._openStatusDetails)
        readBulkTrailErrorFile,

        // -------------------------
        // Excel Update Tasks
        // (Header-safe: updates only given cells)
        // -------------------------
        updateExcelCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateProductMasterTemplateCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateBankMasterTemplateCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateBulktrailCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updatePrimaryAgency_CustomerlevelCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateENCollectSecondaryAllocationCollectionStaff_CustomerlevelCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateAllocationToOwner_customeridLevelCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateUnAllocation_acclevelCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateUnAllocation_customeridlevelCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateBulkPaymentsUploadTemplateCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateAgentCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateStaffCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateAgentTemplateCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateAgencyTemplateCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        updateStaffTemplateCell({ filePath, sheetName, data }) {
          return excelUtils.writeExcelFile(filePath, sheetName, data);
        },

        // -------------------------
        // Move downloads to fixtures
        // -------------------------
        moveAllDownloadsToFixtures() {
          const downloadsFolder = path.join(config.projectRoot, 'cypress', 'downloads');
          const fixturesFolder = path.join(config.projectRoot, 'cypress', 'fixtures');

          if (!fs.existsSync(downloadsFolder)) {
            return `Downloads folder not found: ${downloadsFolder}`;
          }

          const files = fs.readdirSync(downloadsFolder);
          if (files.length === 0) {
            return `No files found in ${downloadsFolder}`;
          }

          // FIX (Windows EPERM/EBUSY): the old fixture may be locked/read-only (Excel, OneDrive, antivirus).
          // Remove it first, COPY instead of rename, retry a few times, then delete the source.
          const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
          const withRetry = (fn, attempts = 6) => {
            for (let i = 1; i <= attempts; i++) {
              try { return fn(); } catch (e) {
                if (!['EPERM', 'EBUSY', 'EACCES'].includes(e.code) || i === attempts) throw e;
                sleep(500 * i);
              }
            }
          };

          files.forEach(file => {
            const sourcePath = path.join(downloadsFolder, file);
            const destPath = path.join(fixturesFolder, file);

            if (fs.existsSync(destPath)) {
              withRetry(() => { fs.chmodSync(destPath, 0o666); fs.unlinkSync(destPath); });
            }
            withRetry(() => fs.copyFileSync(sourcePath, destPath));
            try { withRetry(() => fs.unlinkSync(sourcePath)); } catch (e) { /* source cleanup is best effort */ }
          });

          return `Moved ${files.length} file(s) from downloads to fixtures.`;
        }
      });

      return config;
    },

    specPattern: 'cypress/e2e/tests/**/*.cy.js',
    screenshotOnRunFailure: true,
    video: false
  }
});