import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Digital Strategies - Delete Multiple Strategy Rows', () => {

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

    it('TC_041_POS - Verify multiple strategy rows can be deleted sequentially', () => {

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

            cy.wait(1000);

            // Duplicate the strategy
            cy.get(':nth-child(2) > .dropdown-item')
                .contains('Duplicate')
                .click({ force: true });

            cy.wait(2000);

            // Get current row count
            digitalStrategiesPage.getStrategyRowCount()
                .then(originalCount => {

                    // Delete first strategy row
                    cy.get('.timeline-list > .timeline-item')
                        .first()
                        .find('.action > .red')
                        .click({ force: true });

                    cy.wait(1000);

                    // Confirm deletion
                    cy.get('#confirm-dialog-okay')
                        .contains('Delete')
                        .scrollIntoView()
                        .click({ force: true });

                    cy.wait(1500);

                    // Verify first deletion
                    digitalStrategiesPage.verifyRowCount(originalCount - 1);

                    // Delete another strategy row
                    cy.get('.timeline-list > .timeline-item')
                        .first()
                        .find('.action > .red')
                        .click({ force: true });

                    cy.wait(1000);

                    // Confirm second deletion
                    cy.get('#confirm-dialog-okay')
                        .contains('Delete')
                        .scrollIntoView()
                        .click({ force: true });

                    cy.wait(1500);

                    // Verify second deletion
                    digitalStrategiesPage.verifyRowCount(originalCount - 2);

                });

        });

    });

});