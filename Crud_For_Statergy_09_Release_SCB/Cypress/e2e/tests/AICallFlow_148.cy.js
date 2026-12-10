import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateAICallFlowPage from '../pages/CreateAICallFlowPage';

describe('Attach Flow - Change Flow Button', () => {

    let loginPage;
    let createAICallFlowPage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('DigitalStrategies').then(locators => {
            createAICallFlowPage = new CreateAICallFlowPage(locators);
        });

    });

    it('TC_148 - Verify "Attach Flow" button changes to "Change Flow"', () => {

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

            createAICallFlowPage.verifyChangeFlowButtonDisplayed();

        });

    });

});
