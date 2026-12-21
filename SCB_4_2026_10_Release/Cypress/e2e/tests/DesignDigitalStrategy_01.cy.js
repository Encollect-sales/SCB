import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/testDataUtils';

describe('Design Digital Strategy_01', () => {

    let loginPage;
    let collectionStrategyPage;

    before(() => {
        return getLocators('loginPage')
            .then(loginLocators => {
                loginPage = new LoginPage(loginLocators);
                return getLocators('collectionStrategyPage');
            })
            .then(collectionLocators => {
                collectionStrategyPage = new CollectionStrategyPage(collectionLocators);
            });
    });

    // TC_001: Verify Design Digital Strategy page navigation
    // Description: Verify that the user can navigate to
    // Design Digital Strategy from Collection Strategy.
    //
    // Expected Result: Design Digital Strategy page should open
    // with the text area and Generate Strategy button visible.

    it('Verify Design Digital Strategy page navigation', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_1();

        });
    });
});