
import { getLocators } from '../utils/locatorUtils';
import LoginPage from '../pages/LoginPage';

describe('Agency & User Blacklisting - Login Restriction', () => {

    let loginPage;

    before(() => {
        return getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });
    });

    it('BL-017 - Deny login for a Blacklisted Agency User with valid credentials', () => {
        loginPage.BL017_VerifyBlacklistedUserLoginRestriction();
    });

});
