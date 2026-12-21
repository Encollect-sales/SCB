import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import DigitalCampaignPage from '../pages/DigitalCampaignPage';

describe('Digital Campaign - Copy To Template', () => {

    let loginPage;
    let digitalCampaignPage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('DigitalCampaign').then(locators => {
            digitalCampaignPage = new DigitalCampaignPage(locators);
        });

    });

    it('TC_072 - Verify copied template content matches AI generated message', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalCampaignPage.navigateToDigitalStrategies();

            // Single call: reads the AI text, clicks Copy To Template, compares
            digitalCampaignPage.verifyBodyMatchesAIContent();

        });

    });

});