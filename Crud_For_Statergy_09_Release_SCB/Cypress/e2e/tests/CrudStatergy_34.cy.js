import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Digital Strategies - Editable Tone', () => {

    let loginPage;
    let digitalStrategiesPage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('DigitalStrategies').then(locators => {
            digitalStrategiesPage = new DigitalStrategiesPage(locators);
        });

    });

    it('TC_034_POS - Verify newly added strategy row is positioned below existing strategy rows', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalStrategiesPage.navigateToDigitalStrategies();
                        cy.wait(5000);
        cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button')
            .click({ force: true });

        cy.wait(5000);

        cy.get(':nth-child(2) > .dropdown-item')
            .contains('Duplicate')
            .click({ force: true });

        cy.wait(2000);

        // Get existing row count
        digitalStrategiesPage.getStrategyRowCount()
            .then(originalCount => {

                // Add one new strategy row
                digitalStrategiesPage.addMultipleStrategyDays(1);

                // Verify new row is added
                digitalStrategiesPage.verifyRowCount(originalCount + 1);

                // Verify newly added row is the last row
                cy.get('.timeline-list > .timeline-item')
                    .last()
                    .should('be.visible');

        });

    });

});
});