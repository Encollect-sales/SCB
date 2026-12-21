import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_09', () => {

    let loginPage;
    let collectionStrategyPage;

    before(() => {
        return getLocators('loginPage')
            .then(loginLocators => {
                loginPage = new LoginPage(loginLocators);
                return getLocators('collectionStrategyPage');
            })
            .then(strategyLocators => {
                collectionStrategyPage = new CollectionStrategyPage(strategyLocators);
            });
    });

    // TC_009: Verify prepopulated Email fields are non-editable
    // Description: Verify Channel Type, Entry Point, Recipient Type and Tone cannot be modified.
    // Expected Result: All prepopulated dropdowns should remain disabled.

    it('should verify prepopulated Email fields are non-editable', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_9();
        });
    });
});