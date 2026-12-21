import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import CampaignInsights from '../pages/CampaignInsights';

describe('TC001 - Verify Campaign Insights Page Opens', () => {

    let loginPage;
    let campaignInsightsPage;

    before(() => {
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        campaignInsightsPage = new CampaignInsights();
    });

    it('should open Campaign Insights page successfully', () => {

        getTestData('loginData', 'login').then(user => {

            // Login
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            // Open and verify Campaign Insights page
            campaignInsightsPage.CampaignInsights_TC004();
        });
    });
});

