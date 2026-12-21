
import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_12', () => {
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

    // TC_007: Verify WhatsApp template editor opens with correct values
    // Description: Verify WhatsApp template editor opens with prepopulated values.
    // Expected Result: Channel Type=WhatsApp, Entry Point=Account,
    // Recipient Type=Customer and Tone=Firm.

    it('TC_007 - Verify WhatsApp template editor opens with correct values', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_12();
        });
    });
});
