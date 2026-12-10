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

    it('TC_077 - Verify popup handles missing AI generated email body gracefully', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalCampaignPage.navigateToDigitalStrategies();

            digitalCampaignPage.selectwhatsappIfPresent();

            digitalCampaignPage.clickCopyToTemplate();

            digitalCampaignPage.verifyCommunicationTemplatePopup();

            digitalCampaignPage.verifyBodyFieldExists();

        });

    });

});