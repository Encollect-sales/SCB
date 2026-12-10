
import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import UserCreationPage from '../pages/UserCreationPage';
const path = require('path');
import { faker } from '@faker-js/faker';

describe('UserManagement -User should be able to see the list of fields in staff template as described in step.', () => {
    let loginPage;
    let usercreationpage;

    before(() => {
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('UserCreationPage').then(locators => {
            usercreationpage = new UserCreationPage(locators);
        });
    });

    it('User should be able to see the list of fields in staff template as described in step. - TC_ID_46', () => {
        getTestData('loginData', 'login2').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(900);

            usercreationpage.UserCreationStaffTemplate_download();

            const sheetName = 'Sheet1';

            Cypress.on('uncaught:exception', (err, runnable) => {
                if (err.message.includes('ResizeObserver loop completed with undelivered notifications.')) {
                    return false;
                }
            });

            const empid = faker.number.int({
                min: 10000,
                max: 99999
            }).toString();

            const fn = faker.name.firstName();

            const ln = faker.name.lastName().replace(/[^a-zA-Z]/g, '');

            const phno = faker.number.int({
                min: 1000000000,
                max: 9999999999
            }).toString();

            const email = `${fn.toLowerCase()}@yopmail.com`;

            const data = {
                'A2': 'Telecaller',
                'B2': empid,
                'C2': fn,
                'D2': ln,
                'E2': email,
                'F2': phno,
                'G2': 'Audit and Risk',
                'H2': 'Audit Manager',
                'I2': 'Bangalore'
            };

            const downloadsFolder = Cypress.config('downloadsFolder');
            const fixturesFolder = 'cypress/fixtures';
            const excelFileName = 'StaffTemplate.xlsx';

            const sourceFilePath = path.join(
                downloadsFolder,
                excelFileName
            );

            const destFilePath = path.join(
                fixturesFolder,
                excelFileName
            );

            cy.readFile(
                sourceFilePath,
                { timeout: 60000 }
            ).should('exist');

            cy.task('updateStaffTemplateCell', {
                filePath: sourceFilePath,
                sheetName: sheetName,
                data: data
            });

            cy.task('moveFileToFixtures', {
                fileName: 'StaffTemplate.xlsx'
            });

            cy.readFile(
                destFilePath,
                { timeout: 60000 }
            ).should('exist');

            usercreationpage.UserCreationStaffTemplate_upload01();

            cy.wait(3000);

            cy.contains('User Management')
                .scrollIntoView()
                .click({ force: true });

            cy.wait(2000);

            cy.contains('Staff Empanelment')
                .scrollIntoView()
                .click({ force: true });

            cy.wait(2000);

            cy.contains('Search Staff')
                .scrollIntoView()
                .click({ force: true });

            cy.wait(2000);

            cy.task('readStaffNameFromProcessedFile', {
                filePath: sourceFilePath,
                sheetName: sheetName
            }).then(processedStaffName => {

                cy.log(`Staff Name from processed Excel: ${processedStaffName}`);

                cy.get('#staffName')
                    .clear()
                    .type(processedStaffName);

                cy.wait(1000);

                cy.get('#empStatus')
                    .select('Saved As Draft');

                cy.wait(1000);

                cy.get('#btn-search')
                    .click({ force: true });

                cy.wait(2000);

                cy.get('tbody > tr > :nth-child(1)')
                    .should('be.visible')
                    .and('contain.text', processedStaffName);

                cy.get('tbody > tr > :nth-child(7)')
                    .scrollIntoView()
                    .should('exist')
                    .and('contain.text', 'Saved As Draft');
            });
        });
    });
});

