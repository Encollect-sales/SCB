import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_02', () => {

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

    // TC_002: Verify Design Digital Strategy field availability
    // Description: Verify that the Design Digital Strategy textarea
    // is visible, enabled and has the expected properties.
    //
    // Expected Result: Textarea should be visible and enabled,
    // with 6 rows and a maximum length of 300 characters.

    it('Verify Design Digital Strategy field availability', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_2();

        });
    });
});