
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import UserManagementPage from '../pages/UserManagementPage';

describe('Agency & User Blacklisting -', () => {

    let loginPage;
    let userManagementPage;

    before(() => {
        return getLocators('loginPage').then(loginLocators => {
            loginPage = new LoginPage(loginLocators);

            return getLocators('UserManagementPage');
        }).then(userManagementLocators => {
            userManagementPage =
                new UserManagementPage(userManagementLocators);
        });
    });

    it('BL-030 - Validate mandatory reason for blacklist removal', () => {
        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            userManagementPage.BL018_AgencyUserBlacklisting();
        });
    });
});
