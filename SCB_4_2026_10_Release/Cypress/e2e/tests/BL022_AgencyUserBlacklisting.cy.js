
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import UserManagementPage from '../pages/UserManagementPage';

describe('BL-026 - Reject Bulk Allocation for Blacklisted Agent User', () => {
    let loginPage;
    let userManagementPage;

    before(() => {
        return getLocators('loginPage')
            .then((loginLocators) => {
                loginPage = new LoginPage(loginLocators);
                return getLocators('UserManagementPage');
            })
            .then((userManagementLocators) => {
                userManagementPage = new UserManagementPage(
                    userManagementLocators
                );
            });
    });

    it('should fail bulk processing for a blacklisted Agent User', () => {
        getTestData('loginData', 'login').then((user) => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            userManagementPage.BL022_AgencyUserBlacklisting();
        });
    });
});
