import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import TrailsPage from '../pages/TrailsPage';
const path = require('path');
import { faker } from '@faker-js/faker';

describe('Trails - Agreement id - Valid row + invalid row gives Partially Processed - CC', () => {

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

    it('Trails - TC_ID_90 - Row 2 has special characters in Agreement id, row 3 is valid -> Partially Processed; valid row visible in Trail History.', () => {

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
                'A2': '187@#65',
                'B2': '66668',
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
                'O2': 'new',
                'A3': '4726428046987990',
                'B3': '66668',
                'C3': 'yes',
                'D3': 'PTP',
                'E3': 'PTP',
                'F3': ptpDate,
                'G3': '109',
                'H3': '',
                'I3': 'Bulk upload',
                'J3': phoneNumber,
                'K3': city,
                'L3': address,
                'M3': email,
                'N3': 'permanent',
                'O3': 'new'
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
                    trailspage.BulkTrail_Partially_Processed(["Account number does not exist in database"]);

                    cy.wait(3000);

                    // Verify the uploaded data in Account Details > Trail History
                    const trailHistoryData = {
                        accountNumber: data['A3'],
                        customerMet: 'Met Customer',
                        dispCode: 'PTP',
                        ptpDate: ptpDate,
                        ptpAmount: '109',
                        remarks: data['I2']
                    };
                    trailspage.AccountDetailscc(trailHistoryData);
                });

            });

        });

    });

});
