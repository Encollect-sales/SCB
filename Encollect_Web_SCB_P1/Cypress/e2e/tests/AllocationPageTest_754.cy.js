import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import AllocationPage from '../pages/AllocationPage';
import { getLocators } from '../utils/locatorUtils';

describe('Allocation - Upload Agency Allocation Owner', () => {
  let loginPage;
  let allocationPage;

  const excelFileName = 'AllocationToOwner_Accountlevel.xlsx';
  const filePath = `${Cypress.config('downloadsFolder')}/${excelFileName}`;

  before(() => {
    getLocators('loginPage').then((locators) => {
      loginPage = new LoginPage(locators);
    });

    getLocators('allocationPage').then((locators) => {
      allocationPage = new AllocationPage(locators);
    });
  });

  it('Agency Level Allocation - TC_ID_363', () => {
    // Remove any stale copy so the new download keeps its exact name
    cy.task('deleteFile', filePath);

    getTestData('loginData', 'login').then((user) => {
      loginPage.login(user.Companyname, user.email, user.password);

      // Download the template
      allocationPage.downloadAgencyAllocationOwner();

      // Wait until the file really exists before editing it
      cy.readFile(filePath, null, { timeout: 15000 }).should('exist');

      // Update the Excel file
      cy.task('updateExcelCell', {
        filePath,
        sheetName: 'Sheet1',
        data: { A2: 'DMI0010811195' },
      }).then(() => {
        cy.log('Account number updated successfully in the Excel file');

        // Upload and verify the status is Failed
        allocationPage.uploadAgencyAllocationBatchWrongAccountNo(filePath);
      });
    });
  });
});