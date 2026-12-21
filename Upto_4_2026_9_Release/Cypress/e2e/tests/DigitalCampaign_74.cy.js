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

    it('TC_074 - Verify popup can be opened for different Email strategy rows', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalCampaignPage.navigateToDigitalStrategies();

            digitalCampaignPage.clickCopyToTemplateForRow(1);

            digitalCampaignPage.verifyCommunicationTemplatePopup();

            digitalCampaignPage.closeCommunicationTemplatePopup();

            digitalCampaignPage.clickCopyToTemplateForRow(2);

            digitalCampaignPage.verifyCommunicationTemplatePopup();

        });

    });

});