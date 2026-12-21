
import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_11', () => {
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

    // TC_006: Verify SMS prepopulated fields are read-only
    // Description: Verify Channel Type, Entry Point,
    // Recipient Type and Tone cannot be edited.
    // Expected Result: All four prepopulated fields should be disabled.

    it('TC_006 - Verify SMS prepopulated fields are read-only', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_11();
        });
    });
});
