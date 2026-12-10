import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateAICallFlowPage from '../pages/CreateAICallFlowPage';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Attach Flow - Retained After Save', () => {

    let loginPage;
    let createAICallFlowPage;
    let digitalStrategiesPage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('DigitalStrategies').then(locators => {
            createAICallFlowPage = new CreateAICallFlowPage(locators);
        });

        getLocators('DigitalStrategies').then(locators => {
            digitalStrategiesPage = new DigitalStrategiesPage(locators);
        });

    });

    it('TC_150 - Verify selected flow details are retained after saving', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createAICallFlowPage.navigateToAICallStrategy();

            createAICallFlowPage.selectAICallIfPresent();

            createAICallFlowPage.clickAttachFlow();

            createAICallFlowPage.selectFlow();

            createAICallFlowPage.clickSubmit();

            createAICallFlowPage.saveStrategy();

            digitalStrategiesPage.verifyStrategySaved();

            createAICallFlowPage.reopenSavedStrategy();
            createAICallFlowPage.selectAICallIfPresent();
            createAICallFlowPage.selectFlow();
            cy.get('.card-footer > .btn-secondary').click({force:true});
            createAICallFlowPage.verifyFlowNameDisplayed('PTP');

        });

    });

});
