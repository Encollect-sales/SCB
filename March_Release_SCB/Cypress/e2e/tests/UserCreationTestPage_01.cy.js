
import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import UserCreationPage from '../pages/UserCreationPage';
const path = require('path');
import { faker, tr } from '@faker-js/faker';

describe('UserManagement - First name allows only alphabets and spaces are allowed.', () => {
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

    it('User downloads the agent template, updates the Excel sheet, uploads the updated Excel sheet and verifies Saved As Draft - TC_ID_01', () => {

        getTestData('loginData', 'login2').then(user => {

            loginPage.login(user.Companyname, user.email, user.password);

            cy.wait(900);

            usercreationpage.UserCreationAgentTemplate_download();

            const sheetName = 'Sheet1';

            Cypress.on('uncaught:exception', (err, runnable) => {
                if (err.message.includes('ResizeObserver loop completed with undelivered notifications.')) {
                    return false;
                }
            });

            const firstName = faker.name.firstName();
            const lastName = faker.name.lastName();

            const phoneNumber = faker.number.int({
                min: 1000000000,
                max: 9999999999
            }).toString();

            const email = `${firstName.toLowerCase()}@yopmail.com`;

            const data = {
                'A2': 'FOS',
                'B2': firstName,
                'C2': lastName,
                'D2': '99991',
                'E2': '',
                'F2': '435454',
                'G2': '',
                'H2': '',
                'I2': '',
                'J2': 'Agency Frontend',
                'K2': 'Agent',
                'L2': '18-10-1979',
                'M2': phoneNumber,
                'N2': email,
                'O2': 'yop',
                'P2': 'bakori',
                'Q2': '765523',
                'R2': '19-10-2022',
                'S2': '19-10-2023',
                'T2': '10-10-2033',
                'U2': 'resr'
            };

            const downloadsFolder = Cypress.config('downloadsFolder');

            const fixturesFolder = 'cypress/fixtures';

            const excelFileName = 'AgentTemplate.xlsx';

            const sourceFilePath = path.join(
                downloadsFolder,
                excelFileName
            );

            const destFilePath = path.join(
                fixturesFolder,
                excelFileName
            );

            cy.readFile(sourceFilePath, {
                timeout: 60000
            }).should('exist');

            cy.task('updateAgentTemplateCell', {
                filePath: sourceFilePath,
                sheetName: sheetName,
                data: data
            }).then(() => {

                cy.log('Excel file updated successfully with new data');

            });

            cy.task('moveAllDownloadsToFixtures').then(result => {

                cy.log(result);

            });

            cy.readFile(destFilePath, {
                timeout: 60000
            }).should('exist');

            usercreationpage.UserCreationAgentTemplate_upload_01();

            cy.wait(2000);

            cy.task('readAgentTemplateFirstName', {
                filePath: destFilePath,
                sheetName: sheetName
            }).then(processedFirstName => {

                cy.log(`First Name from processed file: ${processedFirstName}`);
                cy.contains("User Management").scrollIntoView().click({force:true});
                cy.wait(2000);
                cy.contains("Agent Empanelment").scrollIntoView().click({force:true});
                cy.wait(2000);
                cy.contains("Search Agent").scrollIntoView().click({force:true});
                cy.wait(2000);
                cy.get('#agentName').clear().type(processedFirstName);
                cy.wait(2000);
                cy.get('#empStatus').select('Saved As Draft');

                cy.get('#btn-search')
                    .click({ force: true });

                cy.wait(2000);
                cy.get('tbody > tr > :nth-child(1)').scrollIntoView().should('be.visible').and('contain.text', processedFirstName);
                cy.wait(2000);
                cy.get('tbody > tr > :nth-child(8)').scrollIntoView().should('exist').and('contain.text', 'SavedAsDraft');

            });
        });
    });
});
