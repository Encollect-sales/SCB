import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import LegalBulkUploadPage from '../pages/LegalBulkUploadPage';

describe('Notice Bulk Upload - Invalid File Format', () => {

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

    it('TC_EDG_10 - Upload CSV file and verify file format error message', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(3000);

            legalPage.navigatetolegaluploads();
            cy.get('#upload-template-type').select('Bulk Upload Of Notice Details');
            cy.wait(2000);
            cy.get('input[type="file"]').attachFile('BulkUploadOfNoticeDetails.csv');
            cy.wait(2000);
            cy.get('#upload-template-button').click({force:true});
            cy.wait(2000);
            cy.get('#confirm-dialog-okay').click({force:true});
            cy.contains('xls').scrollIntoView().should('be.visible');

        });

    });

});