import 'cypress-file-upload';

// NOTE: unused imports (getLocators, getBaseUrl, faker) were removed. They were
// never used in this class, and '../utils/locatorUtils' had different letter-case
// from '../utils/Locatorutils' used in every spec -> breaks on case-sensitive file systems.

class TrailsPage {
  constructor(locators) {
    this.locators = locators;
  }

  TrailsTestPage_01(){
    cy.get(this.locators.Clickontrials).contains('Trails').should('be.visible');
    cy.wait(2000);

  }

  TrailsTestPage_02(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).contains('Trail Upload Status').should('be.visible');
  cy.wait(2000);

  }

  TrailsTestPage_03(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.contains('Trail Upload Status').should('be.visible');
  cy.wait(2000);

  }

   TrailsTestPage_04(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.contains('File Name').should('be.visible');
  cy.wait(2000);

   }

   TrailsTestPage_05(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.contains('File Upload Date').should('be.visible');
  cy.wait(2000);

   }
   
     TrailsTestPage_06(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.contains('Status').scrollIntoView().should('exist');
  cy.wait(2000);

   }

  TrailsTestPage_07(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.contains('Transaction ID').should('be.visible');
  cy.wait(2000);
  }

TrailsTestPage_08(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).contains('Search').should('be.visible');
  cy.wait(2000);
}

TrailsTestPage_09(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickoncancel).contains('Cancel').should('be.visible');
  cy.wait(2000);
}

   TrailsTestPage_10(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Failed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.contains("Search Result").should("be.visible");
  cy.wait(2000);

   }

  TrailsTestPage_11(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Failed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.contains("Search Result").should("be.visible");
  cy.wait(2000);
  cy.get('tbody > :nth-child(1) > :nth-child(3)').contains("Failed").should("be.visible");
  cy.wait(2000);
  }

TrailsTestPage_12(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Invalid File Format");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.contains("Search Result").should("be.visible");
  cy.wait(2000);
  cy.get('tbody > :nth-child(1) > :nth-child(3)').contains("Invalid File Format").should("be.visible");
  cy.wait(2000);

}
 
TrailsTestPage_13(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Partially Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.contains("Search Result").should("be.visible");
  cy.wait(2000);
  cy.get('tbody > :nth-child(1) > :nth-child(3)').contains("Partially Processed").should("be.visible");
  cy.wait(2000);
}

TrailsTestPage_14(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.contains("Search Result").should("be.visible");
  cy.wait(2000);
  cy.get('tbody > :nth-child(1) > :nth-child(3)').contains("Processed").should("be.visible");
  cy.wait(2000);
}

TrailsTestPage_15(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Uploaded");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.contains("Search Result").should("be.visible");
  cy.wait(2000);
  cy.get('tbody > :nth-child(1) > :nth-child(3)').contains("Uploaded").should("be.visible");
  cy.wait(2000);
  
}

TrailsTestPage_16(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.get('.pagination-next > .page-link').click();
  cy.wait(3000);
  cy.get('.pagination-next > .page-link').click();
  cy.wait(3000);
  cy.get('.pagination-next > .page-link').click();
  cy.wait(3000);
  cy.get('.pagination-next > .page-link').click();
  cy.wait(3000);
  cy.get('.active > .page-link').contains("5").should("be.visible");
  cy.wait(2000);

}

TrailsTestPage_17(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.get(':nth-child(7) > .page-link').click();
  cy.wait(2000);
  cy.get('.pagination-prev > .page-link').click();
  cy.wait(3000);
  cy.get('.pagination-prev > .page-link').click();
  cy.wait(3000);
  cy.get('.pagination-prev > .page-link').click();
  cy.wait(3000);
  cy.get('.pagination-prev > .page-link').click();
  cy.wait(3000);
  cy.get('.active > .page-link').contains("1").should("be.visible");
  cy.wait(2000);
}

TrailsTestPage_18(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.get(".pagination-last > .page-link").click();
  cy.wait(2000);
  cy.get('.pagination-last').should('have.class', 'disabled');
  cy.wait(2000);
}

TrailsTestPage_19(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.get('.pagination-first').should('have.class', 'disabled');
  cy.wait(2000);
}

TrailsTestPage_20(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.get(this.locators.lastpage).click({force:true});
  cy.wait(2000);

}

TrailsTestPage_21(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
   cy.get(this.locators.lastpage).click({force:true});
  cy.wait(2000);
  cy.get(this.locators.firstpage).click({force:true });
  cy.wait(2000);
}

TrailsTestPage_22(){
  cy.get(this.locators.Clickontrials).click();
  cy.wait(2000);
  cy.get(this.locators.Clickontrailuploadstatus).click();
  cy.wait(2000);
  cy.get(this.locators.Clickonstatus).select("Processed");
  cy.wait(2000);
  cy.get(this.locators.Clickonsearch).click();
  cy.wait(2000);
  cy.get("#ItemsPerPage").select("10");
  cy.wait(2000);
  cy.get("#ItemsPerPage").select("15");
  cy.wait(2000);
  cy.get("#ItemsPerPage").select("20");
  cy.wait(2000);
  cy.get("#ItemsPerPage").select("30");
  cy.wait(2000);
  cy.get("#ItemsPerPage").select("40");
  cy.wait(2000);
  cy.get("#ItemsPerPage").select("50");
  cy.wait(2000);
}

  // ====================================================================
  //  BULK TRAIL - TEMPLATE DOWNLOAD
  // ====================================================================
  BulkTrailTemplate_download(){
    cy.get(this.locators.Clickontrials).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.bulk_upload).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.download_button).click({force:true});
  }

  // ====================================================================
  //  INTERNAL HELPERS (shared by every Bulktrail_* method)
  //  FIX: the upload / transaction-id / status code was copy-pasted 9 times.
  // ====================================================================

  // Upload a file, capture the Transaction ID from the pop-up and search it
  // on the "Trail Upload Status" screen.
  _uploadAndSearchByTransactionId(fileName = 'Bulktrail.xlsx', fileInput = 'input[type="file"]') {
    // FIX: clear any Transaction ID left by a previous test (it used to be re-used silently)
    Cypress.env('transactionID', '');

    cy.wait(2000);
    cy.get(fileInput).attachFile(fileName);
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click();
    cy.wait(2000);
    cy.get(this.locators.ClickOnOkay).click();
    cy.wait(4000);

    cy.contains('File Uploaded Successfully', { timeout: 10000 })
      .invoke('text')
      .then((popupText) => {
        cy.log(`Popup text: ${popupText}`);
        const match = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
        // FIX: fail loudly if no Transaction ID is found (previously the test carried on)
        expect(match, 'Transaction ID should be present in the upload pop-up').to.not.equal(null);
        Cypress.env('transactionID', match[1]);
        cy.log(`Transaction ID: ${match[1]}`);
      });

    cy.get(this.locators.Clickontrailuploadstatus).click();
    cy.wait(3000);
    cy.then(() => {
      cy.get('#bulk-trail-trxn-id').clear().type(String(Cypress.env('transactionID')));
    });
    cy.wait(3000);
  }

  // Click Search until the row reaches the expected status.
  // FIX 1: exact match. The old cy.contains('Processed') ALSO matched "Partially Processed".
  // FIX 2: polls instead of a single fixed 3 s wait, so slow processing does not give false failures.
  _waitForUploadStatus(expectedStatus, attemptsLeft = 10) {
    const finalStatuses = ['Failed', 'Error', 'Processed', 'Partially Processed', 'Invalid File Format'];
    cy.get(this.locators.ClickOnStatusSearchBtn).click();
    cy.wait(3000);
    cy.get('tbody > tr > :nth-child(3)').first().invoke('text').then((text) => {
      const actual = text.trim();
      cy.log(`Upload status: "${actual}" (expected "${expectedStatus}")`);
      if (actual === expectedStatus || finalStatuses.includes(actual) || attemptsLeft <= 1) {
        expect(actual, 'Trail upload status').to.equal(expectedStatus);
      } else {
        cy.wait(3000);
        this._waitForUploadStatus(expectedStatus, attemptsLeft - 1);
      }
    });
  }

  // Click the download cell of the status row. When error messages are expected, read the
  // downloaded error Excel file (NOT the screen) and check each message is inside it.
  // Needs the cy.task 'readBulkTrailErrorFile' (see cypress.config.task-snippet.js).
  // Set  verifyBulkTrailErrors=false  in cypress env to skip the file check.
  _openStatusDetails(expectedErrors = []) {
    const errors = [].concat(expectedErrors).filter(Boolean);
    const flag = Cypress.env('verifyBulkTrailErrors');
    const verify = flag !== false && flag !== 'false' && errors.length > 0;
    let startedAt = 0;

    cy.then(() => { startedAt = Date.now() - 1000; });   // evaluated at run time, not at queue time
    cy.get('tr > :nth-child(4) > a').click({force:true});
    cy.wait(3000);

    if (verify) {
      cy.then(() => {
        cy.task('readBulkTrailErrorFile', {
          folder: Cypress.config('downloadsFolder'),
          modifiedAfter: startedAt,
          timeout: 30000
        }).then(({ file, rows }) => {
          cy.log(`Error file downloaded: ${file}`);
          // Error file layout: sheet named after the Transaction ID, with columns UploadStatus and ErrorMessage.
          const headerRow = rows.find((r) => r.some((c) => c.trim().toLowerCase() === 'errormessage')) || [];
          const msgCol = headerRow.findIndex((c) => c.trim().toLowerCase() === 'errormessage');
          const dataRows = rows.slice(rows.indexOf(headerRow) + 1);
          // Use the ErrorMessage column when found, otherwise fall back to the whole file content
          const content = (msgCol >= 0 ? dataRows.map((r) => r[msgCol] || '') : rows.map((r) => r.join(' | ')))
            .join('\n').toLowerCase();
          cy.log(`Error file content (ErrorMessage column):\n${content}`);
          errors.forEach((msg) => {
            expect(content, `Error file "${file}" should contain "${msg}"`).to.contain(msg.toLowerCase());
          });
        });
      });
    }
  }

  // ====================================================================
  //  BULK TRAIL - UPLOAD OUTCOMES
  // ====================================================================
  Bulktrail_Processed(){
    this._uploadAndSearchByTransactionId();
    this._waitForUploadStatus('Processed');
    this._openStatusDetails();
  }

  // expectedStatus is 'Failed' by default; pass 'Error' when the screen shows "Error" (e.g. past Next Action Date)
  Bulktrail_Failed(expectedErrors = [], expectedStatus = 'Failed'){
    this._uploadAndSearchByTransactionId();
    this._waitForUploadStatus(expectedStatus);
    this._openStatusDetails(expectedErrors);
  }

  BulkTrail_Partially_Processed(expectedErrors = []){
    this._uploadAndSearchByTransactionId();
    this._waitForUploadStatus('Partially Processed');
    this._openStatusDetails(expectedErrors);
  }

  Bulktrail_canceled(){
    cy.wait(2000);
    cy.get('input[type="file"]').attachFile('Bulktrail.xlsx');
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click();
    cy.wait(2000);
    cy.get(this.locators.cancelbutton).click();
    cy.wait(4000);
    cy.contains('Account Search').should('be.visible');
  }

  Bulktrail_Failed_csv_file(){
    cy.get(this.locators.Clickontrials).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.bulk_upload).click({force:true});
    cy.wait(2000);
    // NOTE: 'AllocationToOwner.csv' is a fixture borrowed from another module - it must exist in cypress/fixtures.
    cy.get('#bulk-trail-file').attachFile('AllocationToOwner.csv');
    cy.contains('Info!', { timeout: 5000 }).should('be.visible');
    cy.contains(/xls or xlsx/i).should('be.visible');
  }

  Bulktrail_Failed_empty_file(){
    cy.get(this.locators.Clickontrials).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.bulk_upload).click({force:true});
    cy.wait(2000);
    this._uploadAndSearchByTransactionId('empty.xlsx', '#bulk-trail-file');
    this._waitForUploadStatus('Failed');
    this._openStatusDetails();
  }

  Bulktrail_Empty_with_headers(){
    cy.get(this.locators.Clickontrials).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.bulk_upload).click({force:true});
    cy.wait(2000);
    this._uploadAndSearchByTransactionId('BulktrailHeaders.xlsx', '#bulk-trail-file');
    this._waitForUploadStatus('Failed');
    this._openStatusDetails();
  }

  // NOTE: despite the name, this flow cancels the first upload and then uploads the same file again.
  // It does NOT upload twice while the first file is still processing. Name kept for compatibility.
  Bulktrail_Reupload_While_Processing(){
    cy.get(this.locators.Clickontrials).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.bulk_upload).click({force:true});
    cy.wait(2000);
    cy.get('#bulk-trail-file').attachFile('Bulktrail.xlsx');
    cy.get(this.locators.ClickOnUploadBtn).click();
    cy.wait(2000);
    cy.get(this.locators.cancelbutton).click();
    cy.wait(4000);
    cy.get(this.locators.Clickontrials).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.bulk_upload).click({force:true});
    cy.wait(2000);
    this._uploadAndSearchByTransactionId('Bulktrail.xlsx', '#bulk-trail-file');
    this._waitForUploadStatus('Processed');
    this._openStatusDetails();
  }

  Upload_button_disabled(){
    cy.get(this.locators.Clickontrials).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.bulk_upload).click({force:true});
    cy.wait(2000);
    cy.contains('button', 'Upload').should('be.disabled');
    cy.get('input[type="file"]').attachFile('Bulktrail.xlsx');
    cy.contains('button', 'Upload').should('be.enabled');
  }

  // ====================================================================
  //  TRAIL HISTORY VERIFICATION
  //  FIX: 8 near-identical 100-line methods are now one core method + thin wrappers
  //  (old method names kept so existing specs still work).
  //  data = { accountNumber, customerMet, dispCode, ptpDate, ptpAmount, remarks, newArea, newAddress }
  //  ptpDate may be ISO (YYYY-MM-DD) or already in UI format (DD-MMM-YY ...).
  //  ptpDate / ptpAmount are skipped when not supplied (non-PTP dispositions).
  // ====================================================================
  _verifyTrailHistory(data, { cc = false, area = false, address = false } = {}) {
    cy.get(this.locators.accountdetails).click({ force: true });
    cy.wait(2000);
    if (cc) {
      cy.get(this.locators.cc).click({ force: true });
      cy.wait(2000);
    }
    cy.get(this.locators.Account_Number).clear().type(data.accountNumber);
    cy.wait(2000);
    cy.get(this.locators.search).click({ force: true });
    cy.wait(2000);
    cy.get('[style="text-wrap-mode: nowrap; position: relative;"] > span').click({ force: true });
    cy.wait(8000);
    cy.get(cc ? this.locators.toggle : this.locators.togglebutton).click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.Trail_History).click({ force: true });
    cy.wait(2000);

    // Disp Date = today, UI format DD-MMM-YY (September is shown as "Sept")
    const expectedDate = TrailsPage.uiDate(TrailsPage.isoDate(0));
    cy.log(`Expected Disp Date: ${expectedDate}`);
    cy.get(this.locators.Disp_Date)
      .scrollIntoView()
      .should('be.visible')
      .invoke('text')
      .then((actual) => {
        cy.log(`Actual Disp Date: ${actual.trim()}`);
        expect(actual.trim()).to.equal(expectedDate);
      });
    cy.wait(2000);

    // Customer Met - compared case-insensitively ("No contact" in the sheet vs "No Contact" in the UI)
    cy.get(this.locators.Customer_Met)
      .scrollIntoView()
      .should('be.visible')
      .invoke('text')
      .then((actual) => {
        expect(actual.trim().toLowerCase()).to.contain(String(data.customerMet).toLowerCase());
      });
    cy.wait(2000);

    cy.get(this.locators.Disp_code)
      .scrollIntoView()
      .should('be.visible')
      .and('not.be.empty')
      .and('contain.text', data.dispCode);
    cy.wait(2000);

    if (data.ptpDate) {
      const expectedPtp = /^\d{4}-\d{2}-\d{2}$/.test(data.ptpDate)
        ? TrailsPage.uiDate(data.ptpDate)
        : data.ptpDate;
      cy.log(`Expected PTP Date: ${expectedPtp}`);
      cy.get(this.locators.PTP_Date_Next_Action_date)
        .scrollIntoView()
        .should('be.visible')
        .and('not.be.empty')
        .and('contain.text', expectedPtp);
      cy.wait(2000);
    }

    if (data.ptpAmount) {
      cy.get(':nth-child(1) > [style="text-align: right;"]')
        .scrollIntoView()
        .should('be.visible')
        .and('not.be.empty')
        .and('contain.text', data.ptpAmount);
      cy.wait(2000);
    }

    if (data.remarks) {
      cy.get(this.locators.Remarks)
        .scrollIntoView()
        .should('be.visible')
        .and('not.be.empty')
        .and('contain.text', data.remarks);
      cy.wait(2000);
    }

    // New Area and New Address are DIFFERENT columns (10 and 11 in the current grid).
    
    if (area)    { this._verifyExtraColumn(data.newArea, 'New Area', 10); }
    if (address) { this._verifyExtraColumn(data.newAddress, 'New Address', 11); }

    cy.log('Bulk Trail uploaded data is visible in Trail History');
  }

  // Select the column by name in the column chooser, then check its value in the latest row.
  // New Area = column 10, New Address = column 11
  _verifyExtraColumn(expectedValue, columnName, columnNumber) {
    cy.get('.w-100 > .btn-outline-dark').click({ force: true });
    cy.wait(2000);
    cy.contains('.dropdown-item', columnName).scrollIntoView().click({ force: true });   // 'New Address' / 'New Area'
    cy.wait(2000);
    cy.get('.w-100 > .btn-outline-dark').click({ force: true });
    cy.wait(2000);
    cy.get('tbody > :nth-child(1) > :nth-child(10)')
      .scrollIntoView()
      .should('be.visible')
      .and('contain.text', expectedValue);
    cy.wait(2000);
  }

  AccountDetails(data)          { this._verifyTrailHistory(data); }
  AccountDetailsptp(data)       { this._verifyTrailHistory(data); }
  AccountDetailsarea(data)      { this._verifyTrailHistory(data, { area: true }); }
  AccountDetailsaddress(data)   { this._verifyTrailHistory(data, { address: true }); }
  AccountDetailscc(data)        { this._verifyTrailHistory(data, { cc: true }); }
  AccountDetailsptpcc(data)     { this._verifyTrailHistory(data, { cc: true }); }
  AccountDetailsareacc(data)    { this._verifyTrailHistory(data, { cc: true, area: true }); }
  AccountDetailsaddresscc(data) { this._verifyTrailHistory(data, { cc: true, address: true }); }
}

// ----------------------------------------------------------------------
// Static helpers (used by the specs so no date is hard-coded any more)
// ----------------------------------------------------------------------
TrailsPage.MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];

// ISO date (YYYY-MM-DD) for today + offsetDays (negative = past)
TrailsPage.isoDate = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
};

// ISO -> UI format used in Trail History: DD-MMM-YY
TrailsPage.uiDate = (iso) => {
  const [y, m, d] = iso.split('-');
  return `${d}-${TrailsPage.MONTHS[parseInt(m, 10) - 1]}-${y.slice(-2)}`;
};

export default TrailsPage;