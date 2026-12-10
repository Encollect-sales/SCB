import 'cypress-file-upload';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import ContactEnrichmentPage from '../pages/ContactEnrichmentPage';
import { faker } from '@faker-js/faker';
const path = require('path');

describe('Contact Enrichment Scenarios', () => {

  let loginPage;
  let contactenrichmentpage;

  before(() => {

    // Login Page locators
    getLocators('loginPage').then(locators => {
      loginPage = new LoginPage(locators);
    });

    // Contact Enrichment locators
    getLocators('contactenrichment').then(locators => {
      contactenrichmentpage = new ContactEnrichmentPage(locators);
    });

  });

 

  
  it('TC_ID_0043 - Positive – Successfully uploaded contacts appear in History', () => {

    getTestData('loginData', 'login2').then(user => {

      loginPage.login(user.Companyname, user.email, user.password);
      cy.wait(2000);

      contactenrichmentpage.CE_BCU_002();

      const sheetName = 'Sheet1';

      // Ignore ResizeObserver error
      Cypress.on('uncaught:exception', (err) => {
        if (err.message.includes('ResizeObserver loop completed')) {
          return false;
        }
      });

      const phoneNumber = faker.string.numeric(10); 
      const randomAddress = faker.location.streetAddress();
     
      // ---------------- Excel Cell Data ----------------
      const data = {
        'A2': '2234',
        'B2': 'Office',           
        'C2': randomAddress,
        'D2': phoneNumber
      };

      // ---------------- Excel Handling ----------------
      const downloadsFolder = Cypress.config('downloadsFolder');
      const excelFileName = 'BulkContactTemplate.xlsx';
      const sourceFilePath = path.join(downloadsFolder, excelFileName);

      // Update Excel
      cy.task('updateBulkContactTemplateCell', {
        filePath: sourceFilePath,
        sheetName: sheetName,
        data: data
      }).then(() => {
        cy.log('Excel updated successfully');
      });

      // Move file to fixtures
      cy.task('moveAllDownloadsToFixtures');

      // Upload updated Excel
      contactenrichmentpage.contacttemplate_processed_001();
      cy.wait(2000);
cy.contains('a, button', 'Account Search')
  .should('be.visible')
  .click({ force: true });

cy.wait(2000);    cy.wait(2000);
    cy.get('#search-account-number').type('2234');
    cy.wait(2000);
    cy.get('#search-submit-button').click({force:true});
    cy.wait(2000);
cy.contains('tbody tr', 'X2234')
  .should('be.visible')
  .within(() => {
    cy.contains('a', 'X2234')
      .should('exist')
      .click({ force: true });
  });

    cy.wait(2000);
    cy.get('#toggleButton').click({force:true});
    cy.wait(2000);
    cy.contains("Customer Contact Hub").scrollIntoView().should('be.visible').click({force:true});
    cy.wait(2000);
    cy.get('[heading="History"] > .panel > .panel-heading').click({force:true});
    cy.wait(2000);
 
cy.get('#flip-scroll > .scrollable-table > .table > tbody > :nth-child(1) > :nth-child(1) > [style="text-wrap-mode: nowrap; position: relative;"] > span')
  .scrollIntoView()
  .invoke('text')
  .then((rawText) => {

   const text = rawText.replace(/\s/g, '');
cy.log('UI Masked Mobile:', text);

expect(text).to.match(/^\d{2}X+\d{2}$/);
  })
  cy.wait(2000);
 
cy.get('#flip-scroll .scrollable-table .table tbody')
  .should('be.visible')
  .then(($tbody) => {
    cy.log('Contact history table: ' + $tbody.text());
  });  cy.wait(2000);
 
  cy.get('#flip-scroll > .scrollable-table > .table > tbody > :nth-child(1) > :nth-child(2)')
  .invoke('text')
  .then(text => {
    const uiTime = new Date(text);
    const now = new Date();
 
   
   // Check same date
    expect(uiTime.toDateString()).to.eq(now.toDateString());

    // Check time difference within 4 minutes (240000 ms)
    const diff = Math.abs(uiTime.getTime() - now.getTime());
    expect(diff).to.be.lessThan(240000);
  });
 cy.wait(2000);
 

    });

  });

});
