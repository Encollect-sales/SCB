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

    it('TC_032_POS - Verify user can add multiple strategy rows', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);

            digitalStrategiesPage.navigateToDigitalStrategies();

            cy.wait(2000);

            // Duplicate existing strategy
            cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button')
                .click({ force: true });

            cy.wait(5000);

            cy.get(':nth-child(2) > .dropdown-item')
                .contains('Duplicate')
                .click({ force: true });

            cy.wait(2000);

            // Get current row count
            digitalStrategiesPage.getStrategyRowCount()
                .then(originalCount => {

                    cy.log(`Original row count: ${originalCount}`);

                    // Add 3 new rows
                    digitalStrategiesPage.addMultipleStrategyDays(3);

                    cy.wait(2000);

                    // Verify 3 rows were added
                    digitalStrategiesPage.verifyRowCount(
                        originalCount + 3
                    );

                });

        });

    });

});