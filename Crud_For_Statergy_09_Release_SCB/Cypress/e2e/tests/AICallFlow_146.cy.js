import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateAICallFlowPage from '../pages/CreateAICallFlowPage';

describe('Select Pre-Created Flow - Popup Closes After Submit', () => {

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

    it('TC_146 - Verify popup closes after successful submission', () => {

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

            createAICallFlowPage.verifypopupclosed();

            createAICallFlowPage.verifyFlowAttached();

        });

    });

});
