import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import PaymentPage from '../pages/PaymentPage';

describe('Cash Denomination 16', () => {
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

    // Test Scenario: Total denomination amount greater than receipt amount.

    it('Verify submission is blocked when denomination total exceeds receipt amount', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);
            paymentPage.CashDenomination16();
        });
    });
});