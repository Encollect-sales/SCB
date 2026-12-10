import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import LegalBulkUploadPage from '../pages/LegalBulkUploadPage';
const path = require('path');

// ===========================================================================
// NOTE: This is a FILE-LEVEL scenario (TC_E2E_03), not a single-record field
// validation.
//
// Automation note from the test matrix: Requires generating a header-only file.
//
// The header-only file is built with the existing 'clearLegalBulkDataRows'
// task (registered in cypress.config.js), which removes all data rows from
// the downloaded template and keeps the header row.
// ===========================================================================

describe('Notice Bulk Upload - Upload an empty file (headers only, no data rows)', () => {

    let loginPage;
    let legalPage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('LegalBulkUpload').then(locators => {
            legalPage = new LegalBulkUploadPage(locators);
        });

    });

    it('TC_E2E_03 - Upload an empty file (headers only, no data rows)', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(3000);

            legalPage.DownloadLegalNoticeTemplate();

            const fileName = 'BulkUploadOfNoticeDetails.xlsx';
            const sheetName = 'Sheet1';

            Cypress.on('uncaught:exception', (err) => {

                if (err.message.includes('ResizeObserver loop completed with undelivered notifications.')) {
                    return false;
                }

            });

            const downloadsFolder = Cypress.config('downloadsFolder');

            const sourceFilePath = path.join(
                downloadsFolder,
                fileName
            );

            //====================================================
            // Build the file for this scenario
            // Rows/structure: header row only, no data rows
            //====================================================

            cy.task('clearLegalBulkDataRows', {

                filePath: sourceFilePath,
                sheetName

            });

            cy.task('moveAllDownloadsToFixtures');

            //====================================================
            // Upload File
            //====================================================

            legalPage.UploadLegalNoticeTemplate(fileName);
            legalPage.VerifyUploadNoticeFailed();

            // Expectation: System is expected to indicate no records found / nothing to process.
            // TODO: replace with a concrete VerifyNoticeUploadStatus(...) call
            // and status-report assertions once the exact expected behavior
            // is confirmed with the business/dev team (see note above).

            legalPage.getTransactionId().then((txnIdRaw) => {

                const txnId = txnIdRaw.trim();

                cy.log('Transaction ID : ' + txnId);

                legalPage.downloadStatusFile(txnId);

                cy.wait(8000);

                cy.task('findLatestFile', {

                    folder: downloadsFolder,
                    pattern: `BulkUploadOfNoticeDetails_${txnId}`

                }).then((filePath) => {

                    expect(filePath).to.not.be.null;

                    // status report is an .xlsx, so use the Excel-aware reader
                    cy.task('waitForFileStable', { filePath }).then(() => {

                        cy.task('readStatusFile', filePath).then((rows) => {

                            cy.log(`Status report rows: ${JSON.stringify(rows)}`);

                            // TODO: add assertions specific to TC_E2E_03 once the
                            // expected outcome is finalized:
                            // System is expected to indicate no records found / nothing to process.

                        });

                    });

                });

            });

        });

    });

});