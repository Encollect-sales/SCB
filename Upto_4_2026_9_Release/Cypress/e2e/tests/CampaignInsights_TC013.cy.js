import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import CampaignInsightsPage from '../pages/CampaignInsights';

describe('TC011 - Verify Contactable Overview Card', () => {
  let loginPage;
  let campaignInsightsPage;

  before(() => {
    getLocators('loginPage').then(locators => {
      loginPage = new LoginPage(locators);
    });

    getLocators('campaignInsights').then(locators => {
      campaignInsightsPage = new CampaignInsightsPage(locators);
    });
  });

  it('should display the Contactable overview card', () => {
    getTestData('loginData', 'login').then(user => {
      loginPage.login(
        user.Companyname,
        user.email,
        user.password
      );

      cy.wait(2000);
      campaignInsightsPage.CampaignInsights_TC013();
    });
  });
});