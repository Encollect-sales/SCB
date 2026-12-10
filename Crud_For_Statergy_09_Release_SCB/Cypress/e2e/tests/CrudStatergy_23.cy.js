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

    it('TC_023_POS - Verify strategy timeline refreshes after deleting a day-wise strategy', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalStrategiesPage.navigateToDigitalStrategies();
            digitalStrategiesPage.selectcampaign();

            digitalStrategiesPage.getStrategyRowCount().then(originalCount => {

                digitalStrategiesPage.deleteStrategyRow(0);
                digitalStrategiesPage.selectcampaign();

                digitalStrategiesPage.verifyRowCount(originalCount - 1);

            });

        });

    });

});
