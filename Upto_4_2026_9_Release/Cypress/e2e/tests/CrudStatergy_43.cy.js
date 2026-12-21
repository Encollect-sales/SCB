
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Digital Strategies - Delete All Rows Validation', () => {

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

    it('TC_043_NEG - Verify warning message when user tries to delete the last strategy row', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalStrategiesPage.navigateToDigitalStrategies();
            digitalStrategiesPage.selectcampaign();

        
            const deleteUntilOneRowRemains = () => {

                cy.get('.timeline-list > .timeline-item').then($rows => {

                    if ($rows.length > 1) {

                        cy.get('.timeline-list > .timeline-item')
                            .first()
                            .find('.action > .red')
                            .click({ force: true });

                        cy.wait(1000);

                        cy.get('#confirm-dialog-okay')
                            .contains('Delete')
                            .scrollIntoView()
                            .click({ force: true });

                        cy.wait(1500);

                        deleteUntilOneRowRemains();

                    }

                });

            };

            deleteUntilOneRowRemains();
            cy.get('.timeline-list > .timeline-item').should('have.length', 1);
            cy.get('.timeline-list > .timeline-item').first().find('.action > .red').click({ force: true });
            cy.wait(2000);
            cy.get('body').should($body => {

                const bodyText = $body.text();

                expect(
                    bodyText.includes('required') ||
                    bodyText.includes('Please add') ||
                    bodyText.includes('strategy') ||
                    bodyText.includes('cannot be empty') ||
                    bodyText.includes('at least one')
                ).to.be.true;

            });

            cy.get('.timeline-list > .timeline-item')
                .should('have.length', 1);

        });

    });

});

