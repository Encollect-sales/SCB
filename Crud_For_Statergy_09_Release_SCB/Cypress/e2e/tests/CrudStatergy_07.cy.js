
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import DigitalStrategiesPage from '../pages/DigitalStrategiesPage';

describe('Digital Strategies - Editable Tone', () => {

    let loginPage;
    let digitalStrategiesPage;

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('DigitalStrategies').then(locators => {
            digitalStrategiesPage = new DigitalStrategiesPage(locators);
        });

    });

    it('TC_007_POS - Verify tone can be edited independently for each strategy step', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalStrategiesPage.navigateToDigitalStrategies();

            // digitalStrategiesPage.generateAIStrategy();

            digitalStrategiesPage.getToneValues().then(originalTones => {

                digitalStrategiesPage.selectToneForStep(0, 'Soft');

                digitalStrategiesPage.verifyStepTone(0, 'Soft');

                digitalStrategiesPage.verifyOtherStepsUnchanged(
                    originalTones,
                    0
                );

            });

        });

    });

});
