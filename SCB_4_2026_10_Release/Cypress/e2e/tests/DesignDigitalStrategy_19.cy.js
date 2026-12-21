import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_19', () => {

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

    // TC_017: Verify Search Campaigns auto-predictive filter is available
    // Description: Verify that the Search Campaigns auto-predictive filter
    // and Apply button are displayed on the Execution Monitor page.
    // Expected Result: Auto-predictive Search Campaigns filter and Apply
    // button should be displayed.

    it('TC_017 - Verify Search Campaigns auto-predictive filter is available', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_19();
        });
    });
});