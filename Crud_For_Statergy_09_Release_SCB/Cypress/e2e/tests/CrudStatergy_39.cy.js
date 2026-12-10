import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Digital Strategies - Delete Strategy Rows', () => {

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

    it('TC_039_POS - Verify user can delete a middle strategy row', () => {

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
            cy.get(':nth-child(2) > .dropdown-item')
                .contains('Duplicate')
                .click({ force: true });

            cy.wait(2000);

         
            digitalStrategiesPage.getStrategyRowCount()
                .then(originalCount => {

                    cy.get('.timeline-list > .timeline-item')
                        .then($rows => {

                            const middleIndex = Math.floor($rows.length / 2);

                            cy.wrap($rows)
                                .eq(middleIndex)
                                .find('.action > .red')
                                .click({ force: true });

                        });

                    cy.wait(1500);

                
                    cy.get('#confirm-dialog-okay')
                        .contains('Delete')
                        .scrollIntoView()
                        .click({ force: true });

                    digitalStrategiesPage.verifyRowCount(originalCount - 1);

                });

        });

    });

});