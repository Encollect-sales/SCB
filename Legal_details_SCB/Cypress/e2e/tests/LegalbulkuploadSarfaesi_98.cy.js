import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import LegalBulkUploadPage from '../pages/LegalBulkUploadPage';

const path = require('path');

describe('Legal Bulk Upload - Missing Mandatory Column Validation', () => {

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

    it('TC_CF_005 - Verify upload fails when Notice Reference No column is missing', () => {

        getTestData('loginData', 'login').then(user => {

            // Login
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            // Download original template
            legalPage.DownloadLegalTemplate();

            const fileName = 'BulkUploadOfSarfaesiDetails.xlsx';

            const downloadsFolder = Cypress.config('downloadsFolder');

            const filePath = path.join(
                downloadsFolder,
                fileName
            );

            // Remove Notice Reference No column
            cy.task('buildLegalBulkFile', {
                filePath: filePath,
                sheetName: 'Sheet1',
                dropColumns: ['Notice Reference No']
            }).then(() => {

                cy.log('Notice Reference No column removed successfully');

            });

            // Move modified file to fixtures
            cy.task('moveAllDownloadsToFixtures').then(result => {

                cy.log(result);

            });

            // Upload modified file
            legalPage.UploadLegalTemplate(fileName);

            // Verify upload failed
            legalPage.BulkLegalUpload_invalidfileformat();

        });

    });

});