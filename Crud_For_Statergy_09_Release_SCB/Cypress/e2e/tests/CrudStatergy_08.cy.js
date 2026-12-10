import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Digital Strategies - Editable Tone', () => {

    let loginPage;
    let digitalStrategiesPage;

    before(() => {
        getLocators('loginPage').then((locators) => {
            loginPage = new LoginPage(locators);
        });

        getLocators('DigitalStrategies').then((locators) => {
            digitalStrategiesPage = new DigitalStrategiesPage(locators);
        });
    });

    it('TC_008_POS - Verify AI-suggested message updates based on selected tone', () => {

        getTestData('loginData', 'login').then((user) => {

            loginPage.login(user.Companyname, user.email, user.password);

            digitalStrategiesPage.navigateToDigitalStrategies();
            digitalStrategiesPage.clickToneEditIcon();
            digitalStrategiesPage.selectTone('Soft');

            digitalStrategiesPage.getAiMessage().then((softMessage) => {
                cy.log(`SOFT message: ${softMessage}`);
                expect(softMessage).to.not.be.empty;

                // Register BEFORE the click that triggers the request
                cy.intercept('POST', '**/strategy/generate/message').as('generateMessage');

                digitalStrategiesPage.selectTone('Firm');
                cy.get('.action > .green').click({ force: true });

                // Wait for the backend response, and log it for debugging
                cy.wait('@generateMessage').then(({ request, response }) => {
                    cy.log('REQUEST: ' + JSON.stringify(request.body));
                    cy.log('RESPONSE: ' + JSON.stringify(response.body));
                    expect(response.statusCode).to.be.oneOf([200, 201]);
                });

                // Retries until the UI shows a different message
                digitalStrategiesPage.verifyAiMessageChangedFrom(softMessage);

                digitalStrategiesPage.getAiMessage().then((firmMessage) => {
                    cy.log(`FIRM message: ${firmMessage}`);
                    expect(firmMessage).to.not.equal(softMessage);
                });
            });
        });
    });
});