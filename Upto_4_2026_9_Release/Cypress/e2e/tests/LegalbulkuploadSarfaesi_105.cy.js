import 'cypress-file-upload';
import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import LegalBulkUploadPage from '../pages/LegalBulkUploadPage';
import { faker } from '@faker-js/faker';

const path = require('path');

describe('Legal Bulk Upload - Create And Update In Same File', () => {

    let loginPage;
    let legalPage;

    const fileName = 'BulkUploadOfSarfaesiDetails.xlsx';
    const sheetName = 'Sheet1';
    const loanAccountNumber = '68210000005802';

    before(() => {

        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('LegalBulkUpload').then(locators => {
            legalPage = new LegalBulkUploadPage(locators);
        });

    });

    beforeEach(() => {

        Cypress.on('uncaught:exception', (err) => {

            if (
                err.message.includes(
                    'ResizeObserver loop completed with undelivered notifications.'
                )
            ) {
                return false;
            }

        });

    });


    it('TC_CF_012 & TC_CF_013 - Create And Update Same Record', () => {

        getTestData('loginData', 'login').then(user => {

            // =========================================
            // LOGIN
            // =========================================

            loginPage.login(
                user.Companyname,
                user.email,
                user.password
            );

            cy.wait(2000);


            // =========================================
            // DOWNLOAD TEMPLATE
            // =========================================

            legalPage.DownloadLegalTemplate();


            // =========================================
            // CREATE DATA
            // =========================================

            const noticeReferenceNo =
                `NRN${faker.string.numeric(8)}`;

            const partyName =
                faker.person.fullName();

            const trackingId =
                `TRK${faker.string.numeric(10)}`;

            const noticeDateIso =
                '2026-07-17';


            const createData = {

                'A2': '210000001692',
                'B2': loanAccountNumber,
                'C2': partyName,
                'D2': 'Father',
                'E2': 'Create',
                'F2': 'Demand Notice Issued',
                'G2': 'In Progress',
                'H2': noticeReferenceNo,
                'I2': noticeDateIso,
                'J2': 'Delivered',
                'K2': noticeDateIso,
                'L2': 'Delivered',
                'M2': noticeDateIso,
                'N2': 'Delivered',
                'O2': noticeDateIso,
                'P2': trackingId

            };


            const downloadsFolder =
                Cypress.config('downloadsFolder');

            const sourceFilePath =
                path.join(
                    downloadsFolder,
                    fileName
                );


            // =========================================
            // UPDATE EXCEL FOR CREATE
            // =========================================

            cy.task('updateLegalBulkCell', {

                filePath: sourceFilePath,
                sheetName: sheetName,
                data: createData

            });


            cy.task(
                'moveAllDownloadsToFixtures'
            );

         
            // =========================================
            // UPLOAD CREATE FILE
            // =========================================

            legalPage.UploadLegalTemplate(
                fileName
            );


            // =========================================
            // VERIFY CREATE UPLOAD
            // =========================================

            legalPage.BulkLegalUpload_Processed();


            // =========================================
            // VERIFY CREATED RECORD
            // =========================================

            legalPage.OpenAccountDetailsScreen();

            legalPage.EnterLoanAccountNumber(
                loanAccountNumber
            );

            legalPage.OpenCustomerAccount();

            legalPage.ClickLegalDetailsTab();


            legalPage.VerifyLegalDetails({

                noticeReferenceNo:
                    noticeReferenceNo,

                partyName:
                    partyName,

                sarfaesiStage:
                    'Demand Notice Issued',

                sarfaesiStatus:
                    'In Progress',

                noticeDate:
                    noticeDateIso,

                whatsappStatus:
                    'Delivered',

                whatsappDate:
                    noticeDateIso,

                smsStatus:
                    'Delivered',

                smsDate:
                    noticeDateIso,

                physicalStatus:
                    'Delivered',

                physicalDate:
                    noticeDateIso,

                trackingId:
                    trackingId

            });


            // =========================================
            // UPDATE DATA
            // =========================================

            const updatedTrackingId =
                `TRK${faker.string.numeric(10)}`;

            const updatedDateIso =
                '2026-08-01';


            const updateData = {

                // Same Customer ID
                'A2': '210000001692',

                // Same Loan Account
                'B2': loanAccountNumber,

                // Same Party Name
                'C2': partyName,

                'D2': 'Father',

                // UPDATE
                'E2': 'Update',

                // Updated values
                'F2': 'Possession Notice',

                'G2': 'Completed',

                // Same Reference Number
                'H2': noticeReferenceNo,

                'I2': updatedDateIso,

                'J2': 'Delivered',

                'K2': updatedDateIso,

                'L2': 'Delivered',

                'M2': updatedDateIso,

                'N2': 'Delivered',

                'O2': updatedDateIso,

                // New Tracking ID
                'P2': updatedTrackingId

            };


            // =========================================
            // UPDATE SAME EXCEL FILE
            // =========================================

            cy.task('updateLegalBulkCell', {

                filePath: sourceFilePath,
                sheetName: sheetName,
                data: updateData

            });


            cy.task(
                'moveAllDownloadsToFixtures'
            );


            // =========================================
            // UPLOAD UPDATED FILE
            // =========================================
               legalPage.navigatetolegaluploads();
            legalPage.UploadLegalTemplate(
                fileName
            );


            // =========================================
            // VERIFY UPDATE UPLOAD
            // =========================================

            legalPage.BulkLegalUpload_Processed();


            // =========================================
            // VERIFY UPDATED RECORD
            // =========================================

            legalPage.OpenAccountDetailsScreen();

            legalPage.EnterLoanAccountNumber(
                loanAccountNumber
            );

            legalPage.OpenCustomerAccount();

            legalPage.ClickLegalDetailsTab();


            legalPage.VerifyLegalDetails({

                noticeReferenceNo:
                    noticeReferenceNo,

                partyName:
                    partyName,

                sarfaesiStage:
                    'Possession Notice',

                sarfaesiStatus:
                    'Completed',

                noticeDate:
                    updatedDateIso,

                whatsappStatus:
                    'Delivered',

                whatsappDate:
                    updatedDateIso,

                smsStatus:
                    'Delivered',

                smsDate:
                    updatedDateIso,

                physicalStatus:
                    'Delivered',

                physicalDate:
                    updatedDateIso,

                trackingId:
                    updatedTrackingId

            });

        });

    });

});