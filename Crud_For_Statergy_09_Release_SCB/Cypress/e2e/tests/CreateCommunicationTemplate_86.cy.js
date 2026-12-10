import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateCommunicationTemplatePage from '../pages/CreateCommunicationTemplatePage';

describe('Create Communication Template - Create Template', () => {

    let loginPage;
    let createCommunicationTemplatePage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('CreateCommunicationTemplate').then(locators => {
            createCommunicationTemplatePage = new CreateCommunicationTemplatePage(locators);
        });

    });

    it('TC_086 - Verify Create Template button', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createCommunicationTemplatePage.navigateToDigitalStrategies();

            createCommunicationTemplatePage.clickCopyToTemplate();

            createCommunicationTemplatePage.clickCreateTemplate();

            createCommunicationTemplatePage.verifyTemplateCreated();

        });

    });

});