class LegalBulkUploadPage {
  constructor(locators) {
    this.locators = locators;
  }

   DownloadLegalTemplate() {

        cy.contains("System Settings").click({ force: true });
        cy.wait(2000);
        cy.contains("Bulk Upload Of Legal").click({ force: true });
        cy.wait(2000);
        //cy.get(this.locators.bulkuploadlegal).click({ force: true });
        cy.wait(2000);
        cy.get(this.locators.downloaddropdown).select("Bulk Upload Of Sarfaesi Details");
        cy.wait(2000);
        cy.get(this.locators.downloadbutton).click({ force: true });
        cy.wait(3000);

    }

    UploadLegalTemplate(fileName) {
    
        cy.get(this.locators.uploaddropdown).select("Bulk Upload Of Sarfaesi Details");
        cy.wait(2000);
        cy.get(this.locators.chooseFileInput)
            .selectFile(`cypress/fixtures/${fileName}`, {
                force: true
            });

        cy.wait(2000);
        cy.get(this.locators.uploadbutton).click({ force: true });
        cy.wait(2000);

    }
       UploadLegalTemplate107(fileName) {
        //cy.get(this.locators.bulkuploadlegal).click({ force: true });
        cy.wait(2000);
        cy.get(this.locators.uploaddropdown).select("Bulk Upload Of Sarfaesi Details");
        cy.wait(2000);
        cy.get(this.locators.chooseFileInput)
            .selectFile(`cypress/fixtures/${fileName}`, {
                force: true
            });

        cy.wait(2000);
        cy.get(this.locators.uploadbutton).click({ force: true });
        cy.wait(2000);

    }


 BulkLegalUpload_Processed() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);
    cy.get(this.locators.statusfiletype).select("Sarfaesi Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)").should("contain", "Processed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click();
    cy.wait(3000);

}

  BulkLegalUpload_Failed() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);

    cy.get(this.locators.statusfiletype).select("Sarfaesi Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)") .should("contain", "Failed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click();
    cy.wait(3000);

}
  
    OpenAccountDetailsScreen() {

        cy.get(this.locators.accountsearch).click({ force: true });
        cy.wait(3000);

    }


    EnterLoanAccountNumber(accountNumber) {

        cy.get(this.locators.searchacnumber).clear().type(accountNumber);
        cy.wait(2000);
        cy.get(this.locators.search).click({ force: true });
        cy.wait(4000);

    }


    OpenCustomerAccount() {

        cy.get(this.locators.accountnumber).click({ force: true });
        cy.wait(3000);
        cy.get(this.locators.togglebutton).click({ force: true });
        cy.wait(2000);

    }


    ClickLegalDetailsTab() {

        cy.contains("Legal Details").click({ force: true });
        cy.wait(3000);
        cy.contains("Sarfaesi Details").scrollIntoView().should("exist").click({force:true});
        cy.wait(2000);

    }

    
   ClickCaseDetailsTab() {

        cy.contains("Legal Details").click({ force: true });
        cy.wait(3000);
        // cy.contains("Case Details").scrollIntoView().should("exist").click({force:true});
        // cy.wait(2000);

    }



 VerifyLegalDetails(details) {

    // =========================================
    // Convert date to UI format: DD-MMM-YY
    // =========================================
    const formatDateForUI = (dateValue) => {

        if (!dateValue) {
            return '';
        }

        const dateString = String(dateValue).trim();

        let year;
        let month;
        let day;

        // YYYY-MM-DD
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {

            [year, month, day] = dateString.split('-');

        }

        // DD/MM/YYYY
        else if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {

            [day, month, year] = dateString.split('/');

        }

        // DD-MMM-YYYY
        else if (/^\d{2}-[A-Za-z]{3}-\d{4}$/.test(dateString)) {

            [day, month, year] = dateString.split('-');

            const months = {
                Jan: '01',
                Feb: '02',
                Mar: '03',
                Apr: '04',
                May: '05',
                Jun: '06',
                Jul: '07',
                Aug: '08',
                Sep: '09',
                Oct: '10',
                Nov: '11',
                Dec: '12'
            };

            month = months[month];

            if (!month) {
                throw new Error(
                    `Invalid month in date: "${dateString}"`
                );
            }

        }

        // DD-MMM-YY
        else if (/^\d{2}-[A-Za-z]{3}-\d{2}$/.test(dateString)) {

            return dateString;

        }

        else {
            throw new Error(
                `Unsupported date format: "${dateString}"`
            );
        }

        const months = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec'
        ];

        const monthNumber = parseInt(month, 10);

        if (
            isNaN(monthNumber) ||
            monthNumber < 1 ||
            monthNumber > 12
        ) {
            throw new Error(
                `Invalid month in date: "${dateString}"`
            );
        }

        return `${day}-${months[monthNumber - 1]}-${year.slice(-2)}`;
    };


    // =========================================
    // Notice Reference Number
    // =========================================

    if (details.noticeReferenceNo) {

        cy.contains(details.noticeReferenceNo)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // Party Name
    // =========================================

    if (details.partyName) {

        cy.contains(details.partyName)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // Sarfaesi Stage
    // =========================================

    if (details.sarfaesiStage) {

        cy.contains(details.sarfaesiStage)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // Sarfaesi Status
    // =========================================

    if (details.sarfaesiStatus) {

        cy.contains(details.sarfaesiStatus)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // Notice Date
    // =========================================

    if (details.noticeDate) {

        const noticeDate =
            formatDateForUI(details.noticeDate);

        cy.log(`Expected Notice Date: ${noticeDate}`);

        cy.contains(noticeDate)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // WhatsApp Status
    // =========================================

    if (details.whatsappStatus) {

        cy.contains(details.whatsappStatus)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // WhatsApp Date
    // =========================================

    if (details.whatsappDate) {

        const whatsappDate =
            formatDateForUI(details.whatsappDate);

        cy.log(`Expected WhatsApp Date: ${whatsappDate}`);

        cy.contains(whatsappDate)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // SMS Status
    // =========================================

    if (details.smsStatus) {

        cy.contains(details.smsStatus)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // SMS Date
    // =========================================

    if (details.smsDate) {

        const smsDate =
            formatDateForUI(details.smsDate);

        cy.log(`Expected SMS Date: ${smsDate}`);

        cy.contains(smsDate)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // Physical Status
    // =========================================

    if (details.physicalStatus) {

        cy.contains(details.physicalStatus)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // Physical Date
    // =========================================

    if (details.physicalDate) {

        const physicalDate =
            formatDateForUI(details.physicalDate);

        cy.log(`Expected Physical Date: ${physicalDate}`);

        cy.contains(physicalDate)
            .scrollIntoView()
            .should('exist');
    }


    // =========================================
    // Tracking ID
    // =========================================

    if (details.trackingId) {

        cy.contains(details.trackingId)
            .scrollIntoView()
            .should('exist');
    }
}
VerifyLegalDetailsNotExists(details) {

    // Verify Notice Reference Number does not exist
    if (
        details.noticeReferenceNo &&
        details.noticeReferenceNo.toString().trim() !== ''
    ) {
        cy.contains(details.noticeReferenceNo)
            .should('not.exist');
    }

    cy.wait(2000);

    // Verify Tracking ID only when it is provided
    if (
        details.trackingId &&
        details.trackingId.toString().trim() !== ''
    ) {
        cy.contains(details.trackingId)
            .should('not.exist');
    } else {
        cy.log('Tracking ID is blank - skipping Tracking ID verification');
    }

    cy.wait(2000);
}


VerifyCaseDetailsNotExists(details) {

    if (details.fileNumber) {
        cy.contains(details.fileNumber).should('not.exist');
        cy.wait(2000);
    }

    if (details.caseNumber) {
        cy.contains(details.caseNumber).should('not.exist');
        cy.wait(2000);
    }

    if (details.cnr) {
        cy.contains(details.cnr).should('not.exist');
        cy.wait(2000);
    }

}

BulkLegalUpload_PartiallyProcessed() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);
    cy.get(this.locators.statusfiletype).select("Sarfaesi Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)").should("contain", "Partially Processed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click();
    cy.wait(3000);

}

BulkLegalUpload_invalidfileformat() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);
    cy.get(this.locators.statusfiletype).select("Sarfaesi Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)").should("contain", "Invalid File Format");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click();
    cy.wait(3000);

}


BulkLegalUpload_PartiallyProcessedcase() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);
    cy.get(this.locators.statusfiletype).select("Case Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)").should("contain", "Partially Processed");
    cy.wait(2000);
    cy.contains("Click here").scrollIntoView().click({force:true});
    cy.wait(3000);

}

getTransactionId() {
    cy.wait(2000)
    return cy.get(this.locators.transactionIdCell) // adjust to actual selector
        .invoke('text');
}

downloadStatusFile(txnId) {
    cy.contains('tr', txnId)
        .find('a').contains('Click here')
        .click();
}


DownloadCaseTemplate(){
        cy.contains("System Settings").click({ force: true });
        cy.wait(2000);
        cy.contains("Bulk Upload Of Legal").click({ force: true });
        cy.wait(2000);
        //cy.get(this.locators.bulkuploadlegal).click({ force: true });
        cy.wait(2000);
        cy.get(this.locators.downloaddropdown).select("Bulk Upload Of Case Details");
        cy.wait(2000);
        cy.get(this.locators.downloadbutton).click({ force: true });
        cy.wait(3000);
}
navigatetolegaluploads(){
        cy.contains("System Settings").click({ force: true });
        cy.wait(2000);
        cy.contains("Bulk Upload Of Legal").click({ force: true });
        cy.wait(2000);
        //cy.get(this.locators.bulkuploadlegal).click({ force: true });
        cy.wait(2000);
}
UploadCaseTemplate(fileName) {
    
        cy.get(this.locators.uploaddropdown).select("Bulk Upload Of Case Details");
        cy.wait(2000);
        cy.get(this.locators.chooseFileInput)
            .selectFile(`cypress/fixtures/${fileName}`, {
                force: true
            });

        cy.wait(2000);
        cy.get(this.locators.uploadbutton).click({ force: true });
        cy.wait(2000);

    }



VerifyUploadSuccess() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);
    cy.get(this.locators.statusfiletype).select("Case Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)").should("contain", "Processed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click();
    cy.wait(3000);

}

VerifyCaseDetails(details) {

    if (details.fileNumber) {
        cy.get(this.locators.fileNumberValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.fileNumber);
    }

    if (details.subLAN !== undefined) {
        cy.get(this.locators.subLANValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.subLAN);
    }

    if (details.caseFilingDate) {
        cy.get(this.locators.caseFilingDateValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.caseFilingDate);
    }

    if (details.forum) {
        cy.get(this.locators.forumValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.forum);
    }

    if (details.caseType) {
        cy.get(this.locators.caseTypeValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.caseType);
    }

    if (details.caseNumber) {
        cy.get(this.locators.caseNumberValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.caseNumber);
    }

    if (details.caseYear) {
        cy.get(this.locators.caseYearValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.caseYear);
    }

    if (details.petitioner) {
        cy.get(this.locators.petitionerValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.petitioner);
    }

    if (details.respondent) {
        cy.get(this.locators.respondentValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.respondent);
    }

    if (details.cnr) {
        cy.get(this.locators.cnrValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.cnr);
    }

    if (details.lawyer) {
        cy.get(this.locators.lawyerValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.lawyer);
    }

    if (details.nextHearingDate) {
        cy.get(this.locators.nextHearingDateValue)
            .scrollIntoView()
            .should('be.visible')
            .and('contain.text', details.nextHearingDate);
    }

}

VerifyUploadFailed(){
    
    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);

    cy.get(this.locators.statusfiletype).select("Case Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)") .should("contain", "Failed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click({force:true});
    cy.wait(3000);


}

BulkCaseUpload_PartiallyProcessed() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);
    cy.get(this.locators.statusfiletype).select("Case Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)").should("contain", "Partially Processed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click();
    cy.wait(3000);

}

 DownloadLegalNoticeTemplate() {

        cy.contains("System Settings").click({ force: true });
        cy.wait(2000);
        cy.contains("Bulk Upload Of Legal").click({ force: true });
        cy.wait(2000);
        //cy.get(this.locators.bulkuploadlegal).click({ force: true });
        cy.wait(2000);
        cy.get(this.locators.downloaddropdown).select("Bulk Upload Of Notice Details");
        cy.wait(2000);
        cy.get(this.locators.downloadbutton).click({ force: true });
        cy.wait(3000);

    }

    UploadLegalNoticeTemplate(fileName) {
    
        cy.get(this.locators.uploaddropdown).select("Bulk Upload Of Notice Details");
        cy.wait(2000);
        cy.get(this.locators.chooseFileInput)
            .selectFile(`cypress/fixtures/${fileName}`, {
                force: true
            });

        cy.wait(2000);
        cy.get(this.locators.uploadbutton).click({ force: true });
        cy.wait(2000);

    }

    VerifyUploadNoticeFailed(){
    
    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);

    cy.get(this.locators.statusfiletype).select("Notice Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)") .should("contain", "Failed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click({force:true});
    cy.wait(3000);


}

BulkNoticeUpload_PartiallyProcessed() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);
    cy.get(this.locators.statusfiletype).select("Notice Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)").should("contain", "Partially Processed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click();
    cy.wait(3000);

}

VerifyUploadNoticeSuccess() {

    cy.wait(2000);
    cy.get(this.locators.clickokbutton).click();
    cy.wait(5000);
    cy.contains("File Uploaded Successfully", { timeout: 15000 })
        .invoke("text")
        .then((popupText) => {

            cy.log("Popup Text: " + popupText);
            console.log("Popup Text:", popupText);

            const transactionIdMatch = popupText.match(/\d+/);

            expect(transactionIdMatch, "Transaction ID found in popup").to.not.be.null;

            const transactionId = transactionIdMatch[0];

            Cypress.env("transactionID", transactionId);

            cy.log("Transaction ID: " + transactionId);

        });

    cy.then(() => {

        const transactionId = Cypress.env("transactionID");

        expect(transactionId, "Transaction ID").to.not.be.undefined;

        cy.get("#status-transaction-id")
            .clear()
            .type(transactionId.toString());

    });

    cy.wait(2000);
    cy.get(this.locators.statusfiletype).select("Notice Details");
    cy.wait(2000);
    cy.get(this.locators.statussearchbutton).click({ force: true });
    cy.wait(4000);
    cy.get("tbody > tr > :nth-child(3)").should("contain", "Processed");
    cy.wait(2000);
    cy.get("tbody > tr > :nth-child(4)").click();
    cy.wait(3000);

}


VerifyLegalDetailsNotExistsdata(data) {

    // Verify Notice Reference Number only when value is not blank
    if (
        data.noticeReferenceNo !== undefined &&
        data.noticeReferenceNo !== null &&
        data.noticeReferenceNo.toString().trim() !== ''
    ) {
        cy.contains(data.noticeReferenceNo)
            .should('not.exist');
    } else {
        cy.log('Notice Reference Number is blank - cy.contains() skipped');
    }

    // Verify Tracking ID only when value is available
    if (
        data.trackingId !== undefined &&
        data.trackingId !== null &&
        data.trackingId.toString().trim() !== ''
    ) {
        cy.contains(data.trackingId)
            .should('not.exist');
    } else {
        cy.log('Tracking ID is blank - cy.contains() skipped');
    }
}

uploadMissingColumnFile(fileName) {
    cy.contains("System Settings").click({ force: true });
    cy.wait(2000);
    cy.contains("Bulk Upload Of Legal").click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.bulkuploadlegal).click({ force: true });
    cy.wait(2000);
    cy.get('#upload-template-type').select("Bulk Upload Of Sarfaesi Details");
    cy.wait(2000);
    cy.get('input[type="file"]').selectFile(`cypress/fixtures/${fileName}`, { force: true });
    cy.wait(2000);
    cy.contains('button', 'Upload')
        .should('be.visible')
        .click({ force: true });
}

verifyTotalCount(expectedCount) {
    cy.contains('Remarks')
        .parent()
        .should('contain.text', expectedCount);
}

verifySuccessCount(expectedCount) {
    cy.contains('Success')
        .parent()
        .should('contain.text', expectedCount);
}

verifyFailedCount(expectedCount) {
    cy.contains('Fail')
        .parent()
        .should('contain.text', expectedCount);
}

VerifyLegalDetailsExists({ noticeReferenceNo, trackingId }) {

    cy.contains(noticeReferenceNo).scrollIntoView()
        .should('be.visible');

    cy.contains(trackingId).scrollIntoView()
        .should('be.visible');

}

VerifyBulkUploadError(message) {

    cy.contains(message).scrollIntoView().should('be.visible');

}

VerifyPartyName(expectedPartyName) {

    cy.contains('td', 'Party Name')
        .parent('tr')
        .should('contain.text', expectedPartyName);

}

}



export default LegalBulkUploadPage;