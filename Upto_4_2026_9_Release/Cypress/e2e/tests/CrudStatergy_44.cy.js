import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Digital Strategies - Verify Deleted Rows After Save and Reload', () => {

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

    it('TC_044_NEG - Verify deleted strategy rows are not restored after save and reload', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalStrategiesPage.navigateToDigitalStrategies();
            cy.wait(5000);
            cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button').click({ force: true });
            cy.wait(2000);
            cy.get(':nth-child(2) > .dropdown-item').contains('Duplicate').click({ force: true });
            cy.wait(2000);
            digitalStrategiesPage.addStrategyRow(
            'Day 5',
            'SMS',
            'Soft'
        );
            digitalStrategiesPage.getStrategyRowCount()
                .then(originalCount => {
                    cy.get('.timeline-list > .timeline-item').first().find('.action > .red').click({ force: true });
                    cy.wait(2000);
                    cy.get('#confirm-dialog-okay').contains('Delete').scrollIntoView().click({ force: true });
                    cy.wait(2000);
                    digitalStrategiesPage.verifyRowCount(originalCount - 1);
                    digitalStrategiesPage.save();
                    cy.wait(2000);
                    cy.get('.ngx-toastr').should('be.visible');
                    cy.reload();
                    cy.wait(3000);
                    digitalStrategiesPage.navigateToDigitalStrategies();
                    cy.wait(2000);
                    cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button').click({force:true});
                    cy.wait(2000);
                    cy.get(':nth-child(2) > .dropdown-item').click({force:true});
                    cy.wait(2000);
                    digitalStrategiesPage.verifyRowCount(originalCount - 1);

                });

        });

    });

});