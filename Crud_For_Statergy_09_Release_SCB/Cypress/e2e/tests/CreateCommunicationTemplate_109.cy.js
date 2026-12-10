import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import CreateSMSTemplatePage from '../pages/CreateSMSTemplatePage';

describe('Create Communication Template - SMS Mandatory Validation', () => {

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

    it('TC_109 - Verify mandatory field validation', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            createSMSTemplatePage.navigateToSMSStrategy();

             createSMSTemplatePage.selectSMSIfPresent();

            createSMSTemplatePage.clickCopyToTemplate();

            createSMSTemplatePage.clearMandatoryFields();

            createSMSTemplatePage.clickCreateTemplateButton();

            createSMSTemplatePage.verifyMandatoryFieldValidation();

        });

    });

});
