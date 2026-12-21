import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import TrailsPage from '../pages/TrailsPage';
const path = require('path');
import { faker } from '@faker-js/faker';

describe('Trails - Agent ENCollect Code - Agent ENCollect Code exists but is not approved - CC', () => {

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

    beforeEach(() => {

        // Registered before any UI action so it also covers the template download step.
        Cypress.on('uncaught:exception', (err) => {
            if (err.message.includes('ResizeObserver loop completed with undelivered notifications.')) {
                return false;
            }
            return true;
        });

    });

    it('Trails - TC_ID_124 - Existing but un-approved Agent code is rejected. Needs Cypress env unapprovedAgentCode.', function () {
        const unapprovedAgentCode = Cypress.env('unapprovedAgentCode');
        if (!unapprovedAgentCode) {
            cy.log('Cypress env unapprovedAgentCode not configured - test skipped');
            this.skip();
        }


        getTestData('loginData', 'login2').then(user => {

            // Login
            loginPage.login(user.Companyname, user.email, user.password);

            cy.wait(900);

            // Download Bulk Trail Template
            trailspage.BulkTrailTemplate_download();

            const sheetName = 'Sheet1';

            // Random data for the optional columns
            const city = faker.location.city();
            const phoneNumber = faker.number.int({ min: 1000000000, max: 9999999999 }).toString();
            const email = `${faker.string.alpha({ length: 8 }).toLowerCase()}@yopmail.com`;
            const address = faker.location.streetAddress();

            // Next Action Date (YYYY-MM-DD) - always relative to today, never hard-coded
            const ptpDate = TrailsPage.isoDate(30);

            // Excel data - only the field under test differs from a valid row
            const data = {
                'A2': '4726428046987990',
                'B2': unapprovedAgentCode,
                'C2': 'yes',
                'D2': 'PTP',
                'E2': 'PTP',
                'F2': ptpDate,
                'G2': '109',
                'H2': '',
                'I2': 'Bulk upload',
                'J2': phoneNumber,
                'K2': city,
                'L2': address,
                'M2': email,
                'N2': 'permanent',
                'O2': 'new'
            };

            const downloadsFolder = Cypress.config('downloadsFolder');
            const excelFileName = 'Bulktrail.xlsx';
            const sourceFilePath = path.join(downloadsFolder, excelFileName);

            // Update the downloaded file, THEN move it to fixtures, THEN upload it
            cy.task('updateBulktrailCell', {
                filePath: sourceFilePath,
                sheetName: sheetName,
                data: data
            }).then(() => {

                cy.log('Excel file updated successfully with new data');

                cy.task('moveAllDownloadsToFixtures').then(result => {

                    cy.log(result);

                    // Upload the file and verify the status
                    trailspage.Bulktrail_Failed(["Agent code is invalid"]);
                });

            });

        });

    });

});
