import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateCommunicationTemplatePage from '../pages/CreateCommunicationTemplatePage';

describe('Create Communication Template - Empty Body', () => {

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

    it('TC_090 - Verify template creation with empty Template Body', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createCommunicationTemplatePage.navigateToDigitalStrategies();

            createCommunicationTemplatePage.clickCopyToTemplate();

            createCommunicationTemplatePage.clearTemplateBody();

            createCommunicationTemplatePage.savetemplate();

            createCommunicationTemplatePage.verifyBodyValidation();

        });

    });

});