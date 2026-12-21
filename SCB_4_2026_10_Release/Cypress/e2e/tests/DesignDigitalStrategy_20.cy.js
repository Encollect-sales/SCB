import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_20', () => {

    let loginPage;
    let collectionStrategyPage;

    before(() => {
        return getLocators('loginPage')
            .then(loginLocators => {
                loginPage = new LoginPage(loginLocators);
                return getLocators('collectionStrategyPage');
            })
            .then(strategyLocators => {
                collectionStrategyPage =
                    new CollectionStrategyPage(strategyLocators);
            });
    });

    // TC_018: Verify only active run campaigns are displayed in search dropdown
    // Description: Verify that the Search Campaigns dropdown displays only active running campaigns.
    // Expected Result: Only active running campaigns should be listed.

    it('TC_018 - Verify only active run campaigns are displayed in search dropdown', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_20();
        });
    });
});