
import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_18', () => {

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

    // TC_012: Verify user can select pre-existing template
    // Description: Verify that an existing template can be selected
    // and attached successfully to the selected strategy step.
    // Expected Result: Selected template should be attached successfully.

    it('TC_012 - Verify user can select pre-existing template', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_18();

        });
    });
});
