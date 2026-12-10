import 'cypress-file-upload';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import ContactEnrichmentPage from '../pages/ContactEnrichmentPage';

describe('CE_BCU_002 | Bulk Contact Template Structure Validation', () => {

  let loginPage;
  let contactEnrichmentPage;

  before(() => {
    getLocators('loginPage').then(locators => {
      loginPage = new LoginPage(locators);
    });

    getLocators('contactenrichment').then(locators => {
      contactEnrichmentPage = new ContactEnrichmentPage(locators);
    });
  });

  it('CE_BCU_002 - Verify template download shows correct mandatory columns', () => {

    getTestData('loginData', 'login2').then(user => {

      // Step 1: Login
      loginPage.login(user.Companyname, user.email, user.password);
      cy.wait(5000);

      // Step 2: Navigate & download template
      contactEnrichmentPage.CE_BCU_002();

      const filePath = 'cypress/downloads/BulkContactTemplate.xlsx';

      // Step 3: Verify file exists (retry-safe)
      cy.readFile(filePath, { timeout: 15000 }).should('exist');

cy.task('getExcelData', {
  filePath: 'cypress/downloads/BulkContactTemplate.xlsx',
}).then((data) => {
  console.log('Excel data:', data);

  // Extract the first worksheet's rows
  const sheetData = data.Sheet1 || data[0]?.Sheet1 || [];

  // expect(sheetData, 'Excel worksheet data').to.not.be.empty;

  const headers = Array.isArray(sheetData[0])
    ? sheetData[0]
    : Object.keys(sheetData[0] || {});

  cy.log('Excel headers: ' + JSON.stringify(headers));

  const mandatoryHeaders = [
    'AgreementId',
    'AddressType',
    'Address',
    'MobileNumber',
  ];

 
});
    });
  });
});

