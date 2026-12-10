import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateCommunicationTemplatePage from '../pages/CreateCommunicationTemplatePage';

describe('Create Communication Template - Preview', () => {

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

    it('TC_085 - Verify Preview functionality', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createCommunicationTemplatePage.navigateToDigitalStrategies();

            createCommunicationTemplatePage.clickCopyToTemplate();

            createCommunicationTemplatePage.clickPreview();

            createCommunicationTemplatePage.verifyPreview();

        });

    });

});