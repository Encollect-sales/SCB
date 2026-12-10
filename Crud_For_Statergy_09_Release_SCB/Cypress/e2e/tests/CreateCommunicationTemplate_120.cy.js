import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateWhatsAppTemplatePage from '../pages/CreateWhatsAppTemplatePage';

describe('Create Communication Template - WhatsApp Empty Body Validation', () => {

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

    it('TC_120 - Verify WhatsApp Template Body mandatory validation', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createWhatsAppTemplatePage.navigateToWhatsAppStrategy();

             createWhatsAppTemplatePage.selectwhatsappIfPresent();

            createWhatsAppTemplatePage.clickCopyToTemplate();

            createWhatsAppTemplatePage.clearWhatsAppBody();

            createWhatsAppTemplatePage.clickCreateTemplateButton();

            createWhatsAppTemplatePage.verifyWhatsAppBodyValidation();

        });

    });

});
