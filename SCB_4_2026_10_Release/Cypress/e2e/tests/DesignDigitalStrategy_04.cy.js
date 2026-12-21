import LoginPage from '../pages/LoginPage';
import CollectionStrategyPage from '../pages/CollectionStrategyPage';
import { getLocators } from '../utils/locatorUtils';
import { getTestData } from '../utils/TestDataUtils';

describe('Design Digital Strategy_04', () => {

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

    // TC_004: Verify Generate Strategy with valid input
    // Description: Verify that the user can enter a valid strategy
    // description and generate a digital collection strategy.
    //
    // Expected Result: Digital strategy should be generated successfully.

    it('Verify Generate Strategy with valid input', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            collectionStrategyPage.CollectionStrategyPage_4();

        });
    });
});