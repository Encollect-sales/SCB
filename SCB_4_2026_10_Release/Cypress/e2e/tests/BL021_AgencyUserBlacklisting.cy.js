
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import UserManagementPage from '../pages/UserManagementPage';

describe('BL-021 - Prevent Allocation to Blacklisted Agency User', () => {
    let loginPage;
    let userManagementPage;

    before(() => {
        return getLocators('loginPage')
            .then(loginLocators => {
                loginPage = new LoginPage(loginLocators);
                return getLocators('UserManagementPage');
            })
            .then(userManagementLocators => {
                userManagementPage = new UserManagementPage(
                    userManagementLocators
                );
            });
    });

    it('should reject allocation to a blacklisted Agency User', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            userManagementPage.BL021_AgencyUserBlacklisting();
        });
    });
});
