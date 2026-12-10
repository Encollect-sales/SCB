import 'cypress-file-upload';

import { getTestData } from '../utils/TestDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/Locatorutils';
import LegalBulkUploadPage from '../pages/LegalBulkUploadPage';

import { faker } from '@faker-js/faker';

const path = require('path');


describe(
    'Legal Bulk Upload - Extra Column Validation',
    () => {

        let loginPage;
        let legalPage;


        // =========================================
        // BEFORE
        // =========================================

        before(() => {

            getLocators('loginPage').then(locators => {

                loginPage =
                    new LoginPage(locators);

            });


            getLocators('LegalBulkUpload').then(locators => {

                legalPage =
                    new LegalBulkUploadPage(locators);

            });

        });


        // =========================================
        // TC_CF_007
        // =========================================

        it(
            'TC_CF_007 - Verify upload succeeds when file contains an extra column',
            () => {

                getTestData(
                    'loginData',
                    'login'
                ).then(user => {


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


                    const fileName =
                        'BulkUploadOfSarfaesiDetails.xlsx';

                    const sheetName =
                        'Sheet1';


                    // =========================================
                    // HANDLE UNCAUGHT EXCEPTION
                    // =========================================

                    Cypress.on(
                        'uncaught:exception',
                        (err) => {

                            if (
                                err.message.includes(
                                    'ResizeObserver loop completed with undelivered notifications.'
                                )
                            ) {

                                return false;
                            }

                        }
                    );


                    // =========================================
                    // GENERATE TEST DATA
                    // =========================================

                    const noticeReferenceNo =
                        `NRN${faker.string.numeric(8)}`;

                    const trackingId =
                        `TRK${faker.string.numeric(10)}`;


                    const data = {

                        'A2': '210000001692',

                        'B2': '68210000005802',

                        'C2': faker.person.fullName(),

                        'D2': 'Father',

                        'E2': 'Create',

                        'F2': 'Demand Notice Issued',

                        'G2': 'In Progress',

                        'H2': noticeReferenceNo,

                        // Excel date
                        'I2': '2026-07-17',

                        'J2': 'Delivered',

                        // Excel date
                        'K2': '2026-07-17',

                        'L2': 'Delivered',

                        // Excel date
                        'M2': '2026-07-17',

                        'N2': 'Delivered',

                        // Excel date
                        'O2': '2026-07-17',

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
                    // UPDATE EXCEL TEMPLATE
                    // =========================================

                    cy.task(
                        'updateLegalBulkCell',
                        {
                            filePath: sourceFilePath,
                            sheetName: sheetName,
                            data: data
                        }
                    );


                    // =========================================
                    // ADD EXTRA COLUMN Q
                    // =========================================

                    cy.task(
                        'buildLegalBulkFile',
                        {
                            filePath: sourceFilePath,
                            sheetName: sheetName,
                            column: 'Q',
                            header: 'Extra Column',
                            value: 'Test Data'
                        }
                    );


                    // =========================================
                    // MOVE FILE TO FIXTURES
                    // =========================================

                    cy.task(
                        'moveAllDownloadsToFixtures'
                    );


                    // =========================================
                    // UPLOAD FILE
                    // =========================================

                    legalPage.UploadLegalTemplate(
                        fileName
                    );


                    // =========================================
                    // VERIFY UPLOAD PROCESSED
                    // =========================================

                    legalPage.BulkLegalUpload_Processed();


                    // =========================================
                    // OPEN ACCOUNT DETAILS
                    // =========================================

                    legalPage.OpenAccountDetailsScreen();


                    // =========================================
                    // ENTER LOAN ACCOUNT NUMBER
                    // =========================================

                    legalPage.EnterLoanAccountNumber(
                        '68210000005802'
                    );


                    // =========================================
                    // OPEN CUSTOMER ACCOUNT
                    // =========================================

                    legalPage.OpenCustomerAccount();


                    // =========================================
                    // OPEN LEGAL DETAILS TAB
                    // =========================================

                    legalPage.ClickLegalDetailsTab();


                    // =========================================
                    // VERIFY LEGAL DETAILS
                    // =========================================

                    legalPage.VerifyLegalDetails({

                        noticeReferenceNo,

                        sarfaesiStage:
                            'Demand Notice Issued',

                        sarfaesiStatus:
                            'In Progress',

                        // Account Details displays:
                        // 17-Jul-26
                        noticeDate:
                            '2026-07-17',

                        whatsappStatus:
                            'Delivered',

                        whatsappDate:
                            '2026-07-17',

                        smsStatus:
                            'Delivered',

                        smsDate:
                            '2026-07-17',

                        physicalStatus:
                            'Delivered',

                        physicalDate:
                            '2026-07-17',

                        trackingId

                    });

                });

            }
        );

    }
);