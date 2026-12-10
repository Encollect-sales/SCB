import 'cypress-file-upload'; 
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import UserCreationPage from '../pages/UserCreationPage';
const path = require('path');
import { faker } from '@faker-js/faker';

describe('UserManagement -User to enter Parent Agency Code in the bulk upload of agency and user creation template.', () => {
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

    it('User download the agent template User to enter Parent Agency Code in the bulk upload of agency and user creation template.- TC_ID_02', () => {
        getTestData('loginData', 'login2').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
            cy.wait(900);
            usercreationpage.UserCreationAgencyTemplate_download();
            const sheetName = 'Sheet1';
            
            Cypress.on('uncaught:exception', (err, runnable) => {
                if (err.message.includes('ResizeObserver loop completed with undelivered notifications.')) {
                    return false;
                }
            });

            //############################################################################################

            const name = faker.name.firstName()
         const agencycode = faker.number.int({ min: 100000, max: 999999 }).toString();
              const phonenumber = faker.number.int({ min: 1000000000, max: 9999999999 }).toString(); // 10-digit
         const email = `${name.toLowerCase()}@yopmail.com`; // N2 - short, simple

         //###########################################################################################################
         const data = {
                        A2: 'No',
                        B2: '99991',
                        C2: agencycode,  
                        D2: name,                                       
                        E2: '2256',
                        F2: 'Collections',
                        G2: 'Field Agents',
                        H2: '12345321',
                        I2: 'PANCA9614B',
                        J2: 'hamad',
                        K2: 'P',
                        L2: 'Pune',
                        M2: 'wiki field',
                        N2: phonenumber,                          
                        O2: email,
                        P2: '12-10-2022',
                        Q2: '13-10-2023',
                        R2: '10-10-2032',
                        S2: 'Bulk upload',
};


            
                                        const downloadsFolder = Cypress.config('downloadsFolder');
                                        const fixturesFolder = 'cypress/fixtures';
                                        const excelFileName = 'AgencyTemplate.xlsx';
                                        const sourceFilePath = path.join(downloadsFolder, excelFileName);
                                        const destFilePath = path.join(fixturesFolder, excelFileName);
                            
                                        // Update Excel File
                                        cy.task('updateAgencyTemplateCell', {
                                            filePath: sourceFilePath,
                                            sheetName: sheetName,
                                            data: data
                                        }).then(() => {
                                            cy.log('Excel file updated successfully with new data');
                                        });
            
                                        cy.task('moveAllDownloadsToFixtures').then(result => {
                                            cy.log(result);
                                        });
                
                // Upload the file from `fixtures/`
                usercreationpage.UserCreationAgencyTemplate_upload_01();

                cy.wait(2000);

                cy.task('readAgencyTemplateName', {
                    filePath: destFilePath,
                    sheetName: sheetName
                }).then(processedAgencyName => {

                    cy.log(`Agency Name from processed file: ${processedAgencyName}`);
                    cy.contains("User Management").scrollIntoView().click({force:true});
                    cy.wait(2000);
                    cy.contains("Agency Empanelment").scrollIntoView().click({force:true});
                    cy.wait(2000);
                    cy.contains("Search Agency").scrollIntoView().click({force:true});
                    cy.wait(2000);
                    cy.get('#agencyName').clear().type(processedAgencyName);
                    cy.wait(2000);
                    cy.get('#empStatus').select('Saved As Draft');
                    cy.wait(2000);
                    cy.get('#btn-search').click({ force: true });
                    cy.wait(2000);
                    cy.get('tbody > tr > :nth-child(1)').should('be.visible').and('contain.text', processedAgencyName);
                    cy.get('tbody > tr > :nth-child(4)').scrollIntoView().should('exist').and('contain.text', 'Saved As Draft');

                });
            });
        });
    });
