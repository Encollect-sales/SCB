import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';

describe('BL-020 - Verify Login Restored After Checker Approval', () => {
    let loginPage;

    before(() => {
        return getLocators('loginPage').then(loginLocators => {
            loginPage = new LoginPage(loginLocators);
        });
    });

    it('should allow the restored Agency User to log in', () => {
        loginPage.loginRestoredAgencyUser(
            'cashier07@yopmail.com',
            '123@aaAA'
        );

        // Verify the user is not blocked and has reached the authenticated application.
        cy.url().should('not.include', '/login');
        cy.get('body').should('be.visible');
    });
});