
import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_17', () => {

    let loginPage;
    let collectionStrategyPage;

    before(() => {
        return getLocators('loginPage')
            .then(loginLocators => {
                loginPage = new LoginPage(loginLocators);
                return getLocators('collectionStrategyPage');
            })
            .then(collectionLocators => {
                collectionStrategyPage = new CollectionStrategyPage(
                    collectionLocators
                );
            });
    });

    // TC_011: Verify section header renamed to Select Template
    // Description: Verify the header displayed in the template selection area.
    // Expected Result: Header should display "Select Template".

    it('TC_011 - Verify Select Template section header', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_17();
        });
    });
});
