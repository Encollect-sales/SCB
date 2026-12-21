
import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_10', () => {
    let loginPage;
    let collectionStrategyPage;

    before(() => {
        return getLocators('loginPage')
            .then(loginLocators => {
                loginPage = new LoginPage(loginLocators);
                return getLocators('collectionStrategyPage');
            })
            .then(collectionStrategyLocators => {
                collectionStrategyPage = new CollectionStrategyPage(
                    collectionStrategyLocators
                );
            });
    });

    // TC_005: Verify SMS template editor opens with correct values
    // Description: Verify SMS template editor opens with prepopulated values.
    // Expected Result:
    // Channel Type = SMS
    // Entry Point = Account
    // Recipient Type = Customer
    // Tone = Moderate

    it('TC_005 - Verify SMS template editor opens with correct values', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_10();
        });
    });
});
