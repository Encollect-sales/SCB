
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import UserManagementPage from '../pages/UserManagementPage';

describe('Agency & User Blacklisting -', () => {

    let loginPage;
    let userManagementPage;

    before(() => {

        // Load login locators
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        // Load User Management locators
        getLocators('UserManagementPage').then(locators => {
            userManagementPage = new UserManagementPage(locators);
        });

    });

    it('BL-001 - Verify Blacklisted option is available in Empanelment Approval Status dropdown', () => {

        getTestData('loginData', 'login').then(user => {

            // Login to application
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            // Execute BL-001
            userManagementPage.BL001_AgencyUserBlacklisting();

        });

    });

});
