import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import TrailsPage from '../pages/TrailsPage';

describe('Trails - Upload status - Click on Processed in the status field and check first pagination and button should be disbaled', () => {
    let loginPage;
    let trailspage;  

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('Trails').then(locators => {  
            trailspage = new TrailsPage(locators); 
        });
    });

    it('Trails - TC_ID_19', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
                cy.wait(2000);
                trailspage.TrailsTestPage_19();            
            });
        });
    });