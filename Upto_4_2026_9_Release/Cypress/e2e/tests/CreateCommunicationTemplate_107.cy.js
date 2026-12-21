import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateSMSTemplatePage from '../pages/CreateSMSTemplatePage';

describe('Create Communication Template - Create SMS Template', () => {

    let loginPage;
    let createSMSTemplatePage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('CreateCommunicationTemplate').then(locators => {
            createSMSTemplatePage = new CreateSMSTemplatePage(locators);
        });

    });

    it('TC_107 - Verify successful creation of SMS template', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createSMSTemplatePage.navigateToSMSStrategy();

             createSMSTemplatePage.selectSMSIfPresent();

            createSMSTemplatePage.clickCopyToTemplate();

            createSMSTemplatePage.enterUniqueTemplateName().then(() => {

                createSMSTemplatePage.clickCreateTemplateButton();

                createSMSTemplatePage.verifySmsBodyContains().then(({ templateName }) => {

                    createSMSTemplatePage.verifySmsTemplateCreated(templateName);

                    createSMSTemplatePage.verifyModalClosedAndOnStrategyScreen();

                });

            });

        });

    });

});
