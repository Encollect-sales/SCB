
import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_13', () => {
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

    // TC_008: Verify WhatsApp prepopulated fields are read-only
    // Description: Verify prepopulated WhatsApp template fields cannot be edited.
    // Expected Result: Channel Type, Entry Point, Recipient Type and Tone
    // should remain disabled and retain their prepopulated values.

    it('TC_008 - Verify WhatsApp prepopulated fields are read-only', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_13();
        });
    });
});
