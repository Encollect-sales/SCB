
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import UserManagementPage from '../pages/UserManagementPage';

describe('Agency & User Blacklisting -', () => {

    let loginPage;
    let userManagementPage;

    before(() => {
        return getLocators('loginPage').then(loginLocators => {
            loginPage = new LoginPage(loginLocators);

            return getLocators('UserManagementPage');
        }).then(userManagementLocators => {
            userManagementPage = new UserManagementPage(userManagementLocators);
        });
    });

    it('BL-006 - Blacklist an Approved Agency User with a valid reason', () => {

        getTestData('loginData', 'login').then(user => {

            // Login to application
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            // Execute BL-006
            userManagementPage.BL006_AgencyUserBlacklisting();

        });
    });
});
