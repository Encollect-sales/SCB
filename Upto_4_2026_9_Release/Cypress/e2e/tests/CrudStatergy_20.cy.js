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

    it('TC_020_POS - Verify user can save strategy after deleting a strategy row', () => {

        getTestData('loginData', 'login').then(user => {

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            digitalStrategiesPage.navigateToDigitalStrategies();
            digitalStrategiesPage.verifyToneEditIconVisible();

            digitalStrategiesPage.deleteRow(0);

            digitalStrategiesPage.save();

            digitalStrategiesPage.verifyStrategySaved();

        });

    });

});
