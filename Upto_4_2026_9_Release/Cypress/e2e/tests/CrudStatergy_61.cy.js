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

    it('TC_061_NEG - Verify Save Strategy button remains disabled when Day field is blank', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalStrategiesPage.navigateToDigitalStrategies();
            cy.wait(5000);
            cy.get(':nth-child(2) > .actions > .d-flex > .action-icon-button').click({ force: true });
            cy.wait(2000);
            cy.get(':nth-child(2) > .dropdown-item')
                .contains('Duplicate')
                .click({ force: true });

            digitalStrategiesPage.clickAddStrategyDay();
            digitalStrategiesPage.selectChannel('WhatsApp');
            digitalStrategiesPage.selectTone('Soft');
            digitalStrategiesPage.verifySaveStrategyDisabled();

        });

    });

});