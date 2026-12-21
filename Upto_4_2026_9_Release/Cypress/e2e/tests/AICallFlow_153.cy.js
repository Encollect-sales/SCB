import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateAICallFlowPage from '../pages/CreateAICallFlowPage';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Attach Flow - Change Flow Other Steps Unchanged', () => {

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

    it('TC_153 - Verify Change Flow does not affect other strategy steps', () => {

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

            createAICallFlowPage.getStepsSnapshot().then(before => {

                createAICallFlowPage.clickChangeFlow();

                createAICallFlowPage.selectAnotherFlow();

                createAICallFlowPage.clickSubmit();

                createAICallFlowPage.verifyOtherStepsUnchanged(before);

                createAICallFlowPage.saveStrategy();

                digitalStrategiesPage.verifyStrategySaved();

            });

        });

    });

});
