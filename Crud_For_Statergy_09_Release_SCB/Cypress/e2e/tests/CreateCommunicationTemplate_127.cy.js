import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateWhatsAppTemplatePage from '../pages/CreateWhatsAppTemplatePage';

describe('Create Communication Template - Create WhatsApp Template', () => {

    let loginPage;
    let createWhatsAppTemplatePage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('CreateCommunicationTemplate').then(locators => {
            createWhatsAppTemplatePage = new CreateWhatsAppTemplatePage(locators);
        });

    });

    it('TC_127 - Verify successful template creation', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createWhatsAppTemplatePage.navigateToWhatsAppStrategy();

            createWhatsAppTemplatePage.selectwhatsappIfPresent();

            createWhatsAppTemplatePage.clickCopyToTemplate();

            createWhatsAppTemplatePage.enterUniqueTemplateName().then(templateName => {

                createWhatsAppTemplatePage.clickCreateTemplateButton();

                createWhatsAppTemplatePage.verifyWhatsAppTemplateCreated(templateName);

                createWhatsAppTemplatePage.verifyModalClosedAndOnStrategyScreen();

            });

        });

    });

});
