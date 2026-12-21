import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import PaymentPage from '../pages/PaymentPage';

describe('Cash Denomination 02', () => {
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

    // Test Scenario: Verify that the Cash Denomination grid is not displayed when a non-cash payment mode is selected.

    it('Verify grid visibility for non-cash payment', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            paymentPage.CashDenomination02();
        });
    });
});