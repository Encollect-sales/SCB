import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import PaymentPage from '../pages/PaymentPage';

describe('Cash Denomination 18', () => {
    let loginPage;
    let paymentPage;

    before(() => {
        return getLocators('loginPage')
            .then(loginLocators => {
                loginPage = new LoginPage(loginLocators);
                return getLocators('paymentsPage');
            })
            .then(paymentLocators => {
                paymentPage = new PaymentPage(paymentLocators);
            });
    });

    // Test Scenario: Verify exact receipt amount and denomination total match.

    it('Verify submission when receipt amount equals denomination total', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);
            paymentPage.CashDenomination18();
        });
    });
});