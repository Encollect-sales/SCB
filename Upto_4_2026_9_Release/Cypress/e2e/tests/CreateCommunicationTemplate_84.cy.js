import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateCommunicationTemplatePage from '../pages/CreateCommunicationTemplatePage';

describe('Create Communication Template - Modify Body', () => {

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

    it('TC_084 - Verify user can modify pre-populated Template Body', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createCommunicationTemplatePage.navigateToDigitalStrategies();

            createCommunicationTemplatePage.clickCopyToTemplate();

            createCommunicationTemplatePage.generateRandomEmailBody();

        });

    });

});