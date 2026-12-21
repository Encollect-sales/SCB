import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_07', () => {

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

    // TC_007: Verify Copy to Template renamed to Edit in Template Editor
    // Description: Verify updated communication action button label.
    // Expected Result: Button should display Edit in Template Editor.

    it('Verify Edit in Template Editor button label', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_7();

        });
    });
});