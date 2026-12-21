import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import LegalBulkUploadPage from '../pages/LegalBulkUploadPage';
import { faker } from '@faker-js/faker';

const path = require('path');

describe('Legal Bulk Upload - Invalid Sarfaesi Status Validation', () => {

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

    it('TC_014 - Verify upload is processed when an invalid Sarfaesi Status is entered', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            legalPage.DownloadLegalTemplate();

            const sheetName = 'Sheet1';
            const fileName = 'BulkUploadOfSarfaesiDetails.xlsx';

            Cypress.on('uncaught:exception', (err) => {

                if (
                    err.message.includes(
                        'ResizeObserver loop completed with undelivered notifications.'
                    )
                ) {
                    return false;
                }

            });

            const partyName = faker.person.fullName();
            const noticeReferenceNo = `NRN${faker.string.numeric(8)}`;
            const trackingId = `TRK${faker.string.numeric(10)}`;
            const uploadDate = '2026-07-17';

            const data = {

                'A2': '210000001692',
                'B2': '68210000005802',
                'C2': partyName,
                'D2': 'Father',
                'E2': 'Create',
                'F2': 'Demand Notice Issued',
                'G2': 'Invalid Status',       // Invalid Sarfaesi Status
                'H2': noticeReferenceNo,
                'I2': uploadDate,
                'J2': 'Delivered',
                'K2': uploadDate,
                'L2': 'Delivered',
                'M2': uploadDate,
                'N2': 'Delivered',
                'O2': uploadDate,
                'P2': trackingId

            };

            const downloadsFolder = Cypress.config('downloadsFolder');
            const sourceFilePath = path.join(
                downloadsFolder,
                fileName
            );

            // Update Excel file
            cy.task('updateLegalBulkCell', {
                filePath: sourceFilePath,
                sheetName,
                data
            }).then(() => {

                cy.log('Excel updated successfully');

            });

            // Move updated file to fixtures
            cy.task('moveAllDownloadsToFixtures').then(result => {

                cy.log(result);

            });

            // Upload Excel file
            legalPage.UploadLegalTemplate(fileName);

            // Verify upload is processed
            legalPage.BulkLegalUpload_Processed();

            // Open Account Details
            legalPage.OpenAccountDetailsScreen();

            // Search loan account
            legalPage.EnterLoanAccountNumber(
                '68210000005802'
            );

            // Open customer account
            legalPage.OpenCustomerAccount();

            // Open Legal Details tab
            legalPage.ClickLegalDetailsTab();

            // Verify the entry is present
            legalPage.VerifyLegalDetailsExists({

                noticeReferenceNo,
                trackingId

            });

        });

    });

});