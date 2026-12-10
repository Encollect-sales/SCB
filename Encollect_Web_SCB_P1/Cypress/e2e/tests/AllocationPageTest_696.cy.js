
import { readExcelFile } from '../utils/excelUtils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import AllocationPage from '../pages/AllocationPage';
import { getLocators } from '../utils/locatorUtils';


describe('Allocation - Upload Agency Allocation Batch - User should update valid account no, approved agency code and allocation expiry date and save the file.If invalid data entered and user uploaded the file for allocation, the status for this allocation will show as failed.', () => {
    let loginPage;
    let allocationPage;  

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('allocationPage').then(locators => {  
            allocationPage = new AllocationPage(locators);  
        });
    });

    it('Agency Level Allocation - TC_ID_696', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);

           allocationPage.Clickonallocation();
           allocationPage.filltemplate2();
           allocationPage.clickondownloadTemplatetwo();
           

        });
    });
});
