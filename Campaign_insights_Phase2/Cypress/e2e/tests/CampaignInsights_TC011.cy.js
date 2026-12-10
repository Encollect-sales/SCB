import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import CampaignInsightsPage from '../pages/CampaignInsights';

describe('TC009 - Verify Total Accounts Overview Card', () => {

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

  it('should verify the Total Accounts card', () => {

    getTestData('loginData', 'login').then(user => {

      // Step 1: Login
      loginPage.login(
        user.Companyname,
        user.email,
        user.password
      );

      cy.wait(2000);

      // Step 2: Navigate and verify Total Accounts card
      campaignInsightsPage.CampaignInsights_TC011();
    });
  });
});