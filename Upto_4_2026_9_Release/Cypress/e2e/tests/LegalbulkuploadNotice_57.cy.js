import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import LegalBulkUploadPage from '../pages/LegalBulkUploadPage';
const path = require('path');

describe('Notice Bulk Upload - Upload a file containing a mix of valid and invalid rows', () => {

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

    it('TC_E2E_02 - Upload a file containing a mix of valid and invalid rows', () => {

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

                if (
                    err.message.includes(
                        'ResizeObserver loop completed with undelivered notifications.'
                    )
                ) {
                    return false;
                }

            });

            //====================================================
            // Test Data
            //====================================================

            const data = {

                //================================================
                // Row 2 - VALID
                //================================================

                A2: '41174',
                B2: '1667',
                C2: 'Create',
                D2: 'Rajesh Kumar',
                E2: 'Self',
                F2: 'Demand Notice',
                G2: `NREF${Date.now()}01`,
                H2: '2026-07-20',
                I2: 'Delivered',
                J2: '2026-07-21',
                K2: 'Delivered',
                L2: '2026-07-21',
                M2: 'Delivered',
                N2: '2026-07-22',
                O2: 'TRK20260722001',

                //================================================
                // Row 3 - VALID
                //================================================

                A3: '41174',
                B3: '1667',
                C3: 'Create',
                D3: 'Suresh Kumar',
                E3: 'Self',
                F3: 'Demand Notice',
                G3: `NREF${Date.now()}02`,
                H3: '2026-07-20',
                I3: 'Delivered',
                J3: '2026-07-21',
                K3: 'Delivered',
                L3: '2026-07-21',
                M3: 'Delivered',
                N3: '2026-07-22',
                O3: 'TRK20260722002',

                //================================================
                // Row 4 - VALID
                //================================================

                A4: '41174',
                B4: '1667',
                C4: 'Create',
                D4: 'Amit Kumar',
                E4: 'Self',
                F4: 'Demand Notice',
                G4: `NREF${Date.now()}03`,
                H4: '2026-07-20',
                I4: 'Delivered',
                J4: '2026-07-21',
                K4: 'Delivered',
                L4: '2026-07-21',
                M4: 'Delivered',
                N4: '2026-07-22',
                O4: 'TRK20260722003',

                //================================================
                // Row 5 - INVALID
                // Physical Delivery Status > 50 characters
                //================================================

                A5: '41174',
                B5: '1667',
                C5: 'Create',
                D5: 'Invalid User',
                E5: 'Self',
                F5: 'Demand Notice',
                G5: `NREF${Date.now()}04`,
                H5: '2026-07-20',
                I5: 'Delivered',
                J5: '2026-07-21',
                K5: 'Delivered',
                L5: '2026-07-21',
                M5: 'D'.repeat(60),
                N5: '2026-07-22',
                O5: 'TRK20260722004',

                //================================================
                // Row 6 - INVALID
                // Customer Id / Account Number blank
                //================================================

                A6: '',
                B6: '1667',
                C6: 'Create',
                D6: 'Invalid User',
                E6: 'Self',
                F6: 'Demand Notice',
                G6: `NREF${Date.now()}05`,
                H6: '2026-07-20',
                I6: 'Delivered',
                J6: '2026-07-21',
                K6: 'Delivered',
                L6: '2026-07-21',
                M6: 'Delivered',
                N6: '2026-07-22',
                O6: 'TRK20260722005'

            };

            //====================================================
            // Update Excel
            //====================================================

            const downloadsFolder = Cypress.config('downloadsFolder');

            const sourceFilePath = path.join(
                downloadsFolder,
                fileName
            );

            cy.task('updateLegalBulkCell', {

                filePath: sourceFilePath,
                sheetName,
                data

            });

            cy.task('moveAllDownloadsToFixtures');

            //====================================================
            // Upload File
            //====================================================

            legalPage.UploadLegalNoticeTemplate(fileName);

            cy.wait(3000);

            //====================================================
            // Verify Upload
            //====================================================

            legalPage.BulkNoticeUpload_PartiallyProcessed();

            //====================================================
            // Get Transaction ID
            //====================================================

            legalPage.getTransactionId().then((txnIdRaw) => {

                const txnId = txnIdRaw.trim();

                cy.log('Transaction ID : ' + txnId);

                //================================================
                // Download Status File
                //================================================

                legalPage.downloadStatusFile(txnId);

                cy.wait(8000);

                //================================================
                // Find Downloaded Status File
                //================================================

                cy.task('findLatestFile', {

                    folder: downloadsFolder,
                    pattern: `BulkUploadOfNoticeDetails_${txnId}`

                }).then((filePath) => {

                    expect(filePath).to.not.be.null;

                    cy.log('Status File : ' + filePath);

                    //================================================
                    // Read Status CSV
                    //================================================

                    cy.task('readCsv', filePath).then((rows) => {

                        cy.log(
                            `Status report rows: ${JSON.stringify(rows)}`
                        );

                        //================================================
                        // Verify Total Records
                        //================================================

                        expect(rows.length).to.equal(5);

                        //================================================
                        // Count Success Records
                        //================================================

                        const successRows = rows.filter(row =>
                            row.Status &&
                            row.Status.trim().toLowerCase() === 'success'
                        );

                        //================================================
                        // Count Failed Records
                        //================================================

                        const failedRows = rows.filter(row =>
                            row.Status &&
                            row.Status.trim().toLowerCase() === 'fail'
                        );

                        cy.log(
                            'Total Records : ' + rows.length
                        );

                        cy.log(
                            'Success Records : ' + successRows.length
                        );

                        cy.log(
                            'Failed Records : ' + failedRows.length
                        );

                        //================================================
                        // Expected Counts
                        //================================================

                        expect(successRows.length).to.equal(3);

                        expect(failedRows.length).to.equal(2);

                    });

                });

            });

        });

    });

});