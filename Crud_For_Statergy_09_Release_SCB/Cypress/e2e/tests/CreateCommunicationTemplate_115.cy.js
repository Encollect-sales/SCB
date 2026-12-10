import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateWhatsAppTemplatePage from '../pages/CreateWhatsAppTemplatePage';

describe('Create Communication Template - WhatsApp Modify Body', () => {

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

    it('TC_115 - Verify user can modify the WhatsApp Template Body', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createWhatsAppTemplatePage.navigateToWhatsAppStrategy();
            createWhatsAppTemplatePage.selectwhatsappIfPresent();
            createWhatsAppTemplatePage.clickCopyToTemplate();
           createWhatsAppTemplatePage.modifyWhatsAppBody().then(randomMessage => {
    createWhatsAppTemplatePage.verifyWhatsAppBodyContains(randomMessage);

            });

        });

    });

});
