import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import TrailsPage from '../pages/TrailsPage';
const path = require('path');

describe('Trails - Bulk Trail Upload with unmodified template', () => {
    let loginPage;
    let trailspage;

    before(() => {
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('Trails').then(locators => {
            trailspage = new TrailsPage(locators);
        });
    });

    it('Verify upload fails when the downloaded template is uploaded without any changes', () => {
        getTestData('loginData', 'login2').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
            cy.wait(900);

            // 1. Download the template
            trailspage.BulkTrailTemplate_download();

            // 2. Confirm the file was actually downloaded (no edits are made to it)
            const downloadsFolder = Cypress.config('downloadsFolder');
            const excelFileName = 'Bulktrail.xlsx';
            const downloadedFilePath = path.join(downloadsFolder, excelFileName);
            cy.readFile(downloadedFilePath, null, { timeout: 15000 }).should('exist');

            // 3. Move the untouched file to fixtures so the upload step can pick it up
            cy.task('moveAllDownloadsToFixtures');

            // 4. Upload the same file and verify the failure validation
            trailspage.Bulktrail_Failed();
        });
    });
});