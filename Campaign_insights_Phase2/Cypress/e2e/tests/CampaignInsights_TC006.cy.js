import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import CampaignInsightsPage from '../pages/CampaignInsights';

describe('TC006 - Verify Search Segment Dropdown', () => {
  let loginPage;
  let campaignInsightsPage;

  before(() => {
    getLocators('loginPage').then(locators => {
      loginPage = new LoginPage(locators);
    });

    campaignInsightsPage = new CampaignInsightsPage();
  });

  it('should open Search Segment dropdown', () => {
    getTestData('loginData', 'login').then(user => {
      loginPage.login(
        user.Companyname,
        user.email,
        user.password
      );

      cy.wait(2000);
      campaignInsightsPage.CampaignInsights_TC006();
    });
  });
});