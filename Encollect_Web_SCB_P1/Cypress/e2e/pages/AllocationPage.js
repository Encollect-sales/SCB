import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';


class AllocationPage {
  constructor(locators) {
    this.locators = locators;
  }

 Clickonallocation() {
    cy.get(this.locators.allocation).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.uploadallocation).click({force: true});
    cy.wait(2000);
  } 

    Clickonallocation699() {
    cy.get(this.locators.allocation).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.clickonallocationtoowner).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ownerbulkupladaccountlevel).click({force: true});
    cy.wait(2000);
    cy.get('#downloadTemplate3').click({force: true});
    cy.wait(2000);
    //cy.get(this.locators.uploadallocation).click({force:true});
    //cy.wait(2000);
  } 

  Clickonallocation701() {
    cy.get(this.locators.allocation).click({force: true});
    cy.wait(2000);
    cy.get('a[title="Allocation Owner Bulk Upload"]').click({force:true});
    cy.wait(2000);
    cy.get('a[title="Allocation Owner Bulk Upload Customer Level"]').click({force:true});
    cy.wait(2000);
  } 

  fillproductgroup() {

  cy.get(this.locators.pg_select).click({force:true});   

cy.get('.ng-dropdown-panel .ng-option').then(options => {

  const total = options.length;

  const firstIndex  = Math.floor(Math.random() * total);
  let secondIndex   = Math.floor(Math.random() * total);

  while (secondIndex === firstIndex) {
    secondIndex = Math.floor(Math.random() * total);
  }

  cy.wrap(options[firstIndex]).click({ force: true });
  cy.wait(500);

  cy.get(this.locators.pg_select).click({ force: true });
  cy.wait(500);

  cy.wrap(options[secondIndex]).click({ force: true });
});


  }

  fillproduct() {

     cy.get(this.locators.product_select).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  // Re-open dropdown for next option
  cy.get(this.locators.product_select).click({force:true});
  cy.wait(500);

});

  }

  fillsubproduct() {
     cy.get(this.locators.subproduct_select).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  // Re-open dropdown for next option
  cy.get(this.locators.subproduct_select).click({force:true});
  cy.wait(2000);

});

  }

  fillBucketAndCountry(){

     cy.get(this.locators.SelectBucket).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  // Re-open dropdown for next option
  cy.get(this.locators.SelectBucket).click({force:true});
  cy.wait(2000);

});

 cy.get(this.locators.SelectCountry).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  // Re-open dropdown for next option
  cy.get(this.locators.SelectCountry).click({force:true});
  cy.wait(2000);

});
  }

  clickNotAllcated() {
    cy.get(this.locators.notallocated).click({force: true});
     cy.wait(2000);
  }

  clickonAllcated() {
    cy.get(this.locators.allocated).click({force: true});
     cy.wait(2000);
  }

  clickonDownload() {
    cy.get(this.locators.download).click({force: true});
     cy.wait(4000);
  }

  clickonprimaryfile() {
    cy.get(this.locators.primaryZip).click({force: true});
     cy.wait(2000);
  }

  filltemplate() {
    cy.get('#downloadTemplateType1').click({force:true});
    cy.wait(2000);
  }

  filltemplate2() {
    cy.get('#downloadTemplateType2').click({force:true});
    cy.wait(2000);
  }

  filltemplate3() {
    cy.get(':nth-child(1) > .enc-card > .card-content > :nth-child(1) > .form-radio-group > :nth-child(1)').click({force:true});
    cy.wait(2000);
  }

  clickondownloadTemplate() {
    cy.get(this.locators.downloadtemplate).click({force:true});
    cy.wait(2000);
  }

   clickondownloadTemplatetwo() {
    cy.get(this.locators.downloadtemplate2).click({force:true});
    cy.wait(2000);
  }
  
  clickondownloadTemplate1() {
   cy.get('.col-md-12 > .btn').click({force:true});
    cy.wait(2000);
  }



  clickonRadioBtnFA() {
    cy.get(this.locators.RadioBtnFA).click({force:true});
     cy.wait(2000);
  }

  clickonRadioBtnTCA() {
    cy.get(this.locators.RadioBtnTCA).click({force:true});
     cy.wait(2000);
  }

  clickonRadioBtnAO() {
    cy.get(this.locators.RadioBtnAO).click({force:true});
     cy.wait(2000);
  }

    clickonRadioBtnAO1() {
    cy.get(this.locators.RadioBtnAO1).click({force:true});
     cy.wait(2000);
  }

  clickonOK() {
    cy.get(this.locators.ConfirmUpload).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOK).click({force:true});
    cy.wait(2000);
    cy.get('[role="alert"]', { timeout: 10000 }).should('contain.text', 'Filename should not contain any special characters');


  }

   clickonOK1() {
    cy.get(this.locators.ConfirmUpload).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOK).click({force:true});
    cy.wait(4000);
    cy.contains('File Uploaded Successfully', { timeout: 10000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        const transactionId = transactionIdMatch[1];
        cy.log(`Transaction ID: ${transactionId}`);
        cy.wait(1000);
        Cypress.env('transactionID', transactionId);
        cy.wait(1000);
      }
    });
   cy.contains("Allocation Owner Upload Status").click({force:true});
    cy.wait(2000);
    cy.then(() => {
        const transactionId = Cypress.env('transactionID');
        cy.get('#Transactionid').type(transactionId.toString()); // Convert to string if needed
      });
    cy.wait(2000);
    cy.get('#search').click({force:true});
    cy.wait(2000);
    cy.get('tbody > tr > :nth-child(4)').scrollIntoView().contains('Processed').should('be.visible');
    cy.wait(2000);

  }

    clickonOK700() {
    cy.get(this.locators.ConfirmUpload).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOK).click({force:true});
    cy.wait(2000);
  }  

  clickonaccountsearch(){
   cy.get('#nav-item-1-account-search').click({force:true});
   cy.wait(2000);
   cy.get('#search-account-number').type('68210000012749');
   cy.wait(3000);
   cy.get('#search-submit-button').click({force:true});
   cy.wait(5000);
   cy.get('tr.ng-star-inserted > :nth-child(4) > a').click({force:true});
   cy.wait(2000);
   cy.get('#toggleButton > img').click({force:true});
   cy.wait(3000);
   cy.get(':nth-child(16) > .dropdown-item').click({force:true});
   cy.wait(3000);
   cy.contains("Allocation History").should("be.visible");
   cy.wait(2000);
  }

  uploadfile1_Spl_Chr(){

     cy.get(this.locators.uploadfile).should('exist').attachFile('PrimaryAgency(1).xlsx')
  }
  uploadfile1() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('PrimaryAgency.xlsx');
  }

  uploadfile2() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('PrimaryTeleCallingAgency(1).xlsx');
  }

  uploadfile3() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('AllocationToOwner.xlsx');
  }

  uploadfilewithSpclChrctr() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('Allocation#ToOwner.xlsx');
  }

  uploadDocxExtensionFile() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('AllocationToOwner_customeridLevel.xlsx');

  }

   uploadDocxExtensionFile701() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('AllocationToOwner_customeridLevel.xlsx');
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOK).click({force:true});
    cy.wait(6000);
    cy.contains('File Uploaded Successfully', { timeout: 10000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        const transactionId = transactionIdMatch[1];
        cy.log(`Transaction ID: ${transactionId}`);
        cy.wait(1000);
        Cypress.env('transactionID', transactionId);
        cy.wait(1000);
      }
    });
   cy.contains("Allocation Owner Upload Status").click({force:true});
    cy.wait(2000);
    cy.then(() => {
        const transactionId = Cypress.env('transactionID');
        cy.get('#Transactionid').type(transactionId.toString()); // Convert to string if needed
      });
    cy.wait(2000);
    cy.get('#search').click({force:true});
    cy.wait(2000);
    cy.get('tbody > tr > :nth-child(4)').scrollIntoView().contains('Processed').should('exist', {force: true});
    cy.wait(2000);

  }

  clickonUpldCollectorallocation() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBU).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBA).click({force: true});
    cy.wait(2000);
  }

  fillCAtemplate() {
    cy.get('#downloadTemplateType1').click({force:true});
    cy.wait(2000);
  }

  fillCAtemplate2() {
    cy.get('#downloadTemplateType2').click({force:true});
    cy.wait(2000);
  }

  fillCAtemplate3() {
    cy.get('#downloadTemplateType3').click({force:true});
    cy.wait(2000);
  }



  clickonCAdownloadTemplate() {
    cy.get('.card-content > :nth-child(2) > .btn')
    //cy.get(this.locators.CAdownloadtemplt).click({force:true});
    cy.wait(2000);
  }

  clickonCARadioBtnstaff() {
    cy.get(this.locators.CAradiobtnstaff).click({force:true});
  }

  clickonCARadioBtnagnt() {
    //cy.get(this.locators.CAradiobtnagent).click({force:true});
    cy.get('#AllocationType2').click({ force: true });
    // cy.get('input[type="radio"][value="agent"]').click({force:true});

  }

  clickonCARadioBtntelec() {
    cy.get('#allocationType3').click({force:true});
    //cy.get(this.locators.CAradiobtntelec).click({force:true});
  }

  CAuploadfile() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('AllocationToOwner.xlsx');
  }

  CAuploadfile1() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('ENCollectSecondaryAllocationAgent.xlsx');
  }

  CAuploadfile2() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('ENCollectSecondaryAllocationTelecaller.xlsx');
  }

  CAuploadfile3() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('ENCollectSecondaryAllocationCollectionStaff.xlsx');
  }

  clickonCAconfirmOK() {
    cy.get('#fileUploadConfirmation').click({force:true});
    //cy.get(this.locators.CAconfirmOK).click({force:true});
  }

  uploadCAfilewithSpclChrctr() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('ENCollectSecondary#AllocationCollectionStaff copy.xlsx');
  }

  uploadCADocxExtensionFile() {
    cy.get(this.locators.uploadfile).should('exist').attachFile('ENCollectSecondaryAllocationAgent.docx');
  }

  ClickonallocationSAS() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.SecondaryAS).click().click({force:true});
    cy.wait(2000);
  }

  fillfailedstatus() {
    cy.get(this.locators.Status).select('Failed');
    cy.wait(2000);
  }

  fillinvalidstatus() {
    cy.get(this.locators.Status).select('Invalid File Format');
    cy.wait(2000);
  }

  fillprocessed() {
    cy.get(this.locators.Status).select('Processed');
    cy.wait(2000);
  }

  fillpartiallyprocessed() {
    cy.get(this.locators.Status).select('Partially Processed');
    cy.wait(2000);
  }

  filluploaded() {
    cy.get(this.locators.Status).select('Uploaded');
    cy.wait(2000);
  }

  clickonSearch() {
    cy.get(this.locators.Search).click({force:true});
    cy.wait(2000);
    cy.get('h3').should('contain', 'Search Result');
  }

  ClickonallocationPAS() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnAAS).click({force:true});
    cy.wait(2000);
    //cy.get(this.locators.PrimaryAS).click().click({force:true});
    cy.wait(2000);
  }

  ClickonallocationPAF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAABF).click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.clickonPAF).click().click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.clickonPF).click({force:true});
    // cy.wait(2000);
  }

  fillproductgroupPAF() {
    cy.get(this.locators.pg_select_PAF).click({force:true});     
cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').contains('HL').click({ force: true });
cy.wait(2000);

  }

  fillproductPAF() {
    cy.get(this.locators.product_select_PAF).click({force:true});
    cy.wait(2000);
    cy.get('.ng-dropdown-panel .ng-option').contains('Home Loan').click({ force: true });
cy.wait(2000);
  }

  fillsubproductPAF() {
    cy.get(this.locators.subproduct_select_PAF).click({force:true});
    cy.wait(2000);
    cy.get('.ng-dropdown-panel .ng-option').contains('Home Loan').click({ force: true });
cy.wait(2000);
  }

  fillproductgroupPAF1() {
    
    cy.get(this.locators.pg_select_PAF).click({force:true});   

cy.get('.ng-dropdown-panel .ng-option').then(options => {

  const total = options.length;

  const firstIndex  = Math.floor(Math.random() * total);
  let secondIndex   = Math.floor(Math.random() * total);

  while (secondIndex === firstIndex) {
    secondIndex = Math.floor(Math.random() * total);
  }

  cy.wrap(options[firstIndex]).click({ force: true });
  cy.wait(500);

  cy.get(this.locators.pg_select_PAF).click({ force: true });
  cy.wait(500);

  cy.wrap(options[secondIndex]).click({ force: true });
});

  }

  fillproductPAF1() {
   
     cy.get(this.locators.product_select_PAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.product_select_PAF).click({force:true});
  cy.wait(500);

});

  }

  fillsubproductPAF1() {

    cy.get(this.locators.subproduct_select_PAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.subproduct_select_PAF).click({force:true});
  cy.wait(500);

});
  }


  fillproductgroupPAF2() {

     cy.get(this.locators.pg_select_PAF).click({force:true});   

cy.get('.ng-dropdown-panel .ng-option').then(options => {

  const total = options.length;

  const firstIndex  = Math.floor(Math.random() * total);
  let secondIndex   = Math.floor(Math.random() * total);

  while (secondIndex === firstIndex) {
    secondIndex = Math.floor(Math.random() * total);
  }

  cy.wrap(options[firstIndex]).click({ force: true });
  cy.wait(500);

  cy.get(this.locators.pg_select_PAF).click({ force: true });
  cy.wait(500);

  cy.wrap(options[secondIndex]).click({ force: true });
});
  }

  fillproductPAF2() {
    cy.get(this.locators.product_select_PAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.product_select_PAF).click({force:true});
  cy.wait(500);

});
  }

  fillsubproductPAF2() {

    cy.get(this.locators.subproduct_select_PAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.subproduct_select_PAF).click({force:true});
  cy.wait(500);

});
  }

  fillproductgroupPAF3() {

     cy.get(this.locators.pg_select_PAF).click({force:true});   

cy.get('.ng-dropdown-panel .ng-option').then(options => {

  const total = options.length;

  const firstIndex  = Math.floor(Math.random() * total);
  let secondIndex   = Math.floor(Math.random() * total);

  while (secondIndex === firstIndex) {
    secondIndex = Math.floor(Math.random() * total);
  }

  cy.wrap(options[firstIndex]).click({ force: true });
  cy.wait(500);

  cy.get(this.locators.pg_select_PAF).click({ force: true });
  cy.wait(500);

  cy.wrap(options[secondIndex]).click({ force: true });
});
  }

  fillproductPAF3() {
    cy.get(this.locators.product_select_PAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.product_select_PAF).click({force:true});
  cy.wait(500);

});
  }

  fillsubproductPAF3() {
    cy.get(this.locators.subproduct_select_PAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.subproduct_select_PAF).click({force:true});
  cy.wait(500);

});
  }

  fillproductgroupPAF4() {
  
     cy.get(this.locators.pg_select_PAF).click({force:true});   

cy.get('.ng-dropdown-panel .ng-option').then(options => {

  const total = options.length;

  const firstIndex  = Math.floor(Math.random() * total);
  let secondIndex   = Math.floor(Math.random() * total);

  while (secondIndex === firstIndex) {
    secondIndex = Math.floor(Math.random() * total);
  }

  cy.wrap(options[firstIndex]).click({ force: true });
  cy.wait(500);

  cy.get(this.locators.pg_select_PAF).click({ force: true });
  cy.wait(500);

  cy.wrap(options[secondIndex]).click({ force: true });
});
  }

  fillproductPAF4() {
   cy.get(this.locators.product_select_PAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.product_select_PAF).click({force:true});
  cy.wait(500);

});
  }

  fillsubproductPAF4() {
   cy.get(this.locators.subproduct_select_PAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.subproduct_select_PAF).click({force:true});
  cy.wait(500);

});
  }

  fillproductgroupPAF5() {
    cy.get(this.locators.pg_select_PAF).select('1933CAC2741F481FB1015F25AAFEDC26');
    cy.wait(2000);
  }

  fillproductPAF5() {
    cy.get(this.locators.product_select_PAF).select('40');
    cy.wait(2000);
  }

  fillsubproductPAF5() {
    cy.get(this.locators.subproduct_select_PAF).select('41');
    cy.wait(2000)
  }

  fillproductgroupPAF6() {
    cy.get(this.locators.pg_select_PAF).click({force:true});
    cy.wait(2000);
    cy.get('.ng-dropdown-panel .ng-option').contains('Loans Products').click({force:true});
     cy.wait(2000);
  }

  fillproductPAF6() {
    cy.get(this.locators.product_select_PAF).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Vehicle Loan').click({force:true});
     cy.wait(2000);
  }

  fillsubproductPAF6() {
    cy.get(this.locators.subproduct_select_PAF).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Bike').click({force:true});
     cy.wait(2000);
  }

  ClickonallocationBF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.contains('Allocation Filters').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.contains('Agency Allocation by Filters').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonDPD).type('OK');
    cy.wait(2000);
    cy.get(this.locators.clickonDString).type('OK');
    cy.wait(2000);
    cy.get(".panel-open > .panel > .panel-collapse > .panel-body > .row > app-hierarchy-form-field.col-lg-4 > .form-control-group > .form-ng-select > .ng-select-container > .ng-arrow-wrapper").click({force:true});
    cy.wait(2000);
    cy.get('.ng-option-label').eq(1).click({ force: true });
  }

  ClickonallocationOF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.contains('Agency Allocation by Filters').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPAF).click({force: true});
    cy.wait(2000);
     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonCN).type('Amar');
    cy.wait(2000);
    cy.get(this.locators.clickonAN).type('0123456789');
    cy.wait(2000);
    cy.get(this.locators.Unallocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
  }

  ClickonallocationUCAB() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UCAB).click({force:true});
    cy.wait(2000);
  }

  ClickOnGeographyFilter() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.contains('Allocation Filters').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.contains('Agency Allocation by Filters').scrollIntoView().click({force:true});
    cy.wait(2000);
    // // cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    // // cy.wait(2000);
    // cy.get(this.locators.clickonPAF).click().click({force:true});
    // cy.wait(2000);
    cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.GF_region).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('South').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.GF_state).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Tamilnadu').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.GF_city).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Chennai').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.GF_branch).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Chennai Main').click({force:true});
    cy.wait(2000);
  }

  ClickonallocationSAF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.clickonSPF).click({force:true});
    // cy.wait(2000);
  }

  fillproductgroupSAF() {
    cy.get(this.locators.pg_select_SAF).select('39');
    cy.wait(2000);
  }

  fillproductSAF() {
    cy.get(this.locators.product_select_SAF).select('40');
    cy.wait(2000);
  }

  fillsubproductSAF() {
    cy.get(this.locators.subproduct_select_SAF).select('41');
    cy.wait(2000)
  }

  fillproductgroupSAF1() {
    cy.get(this.locators.pg_select_SAF).click({force:true});
    cy.wait(2000);

    cy.get('.ng-dropdown-panel .ng-option').then(options => {

  const total = options.length;

  const firstIndex  = Math.floor(Math.random() * total);
  let secondIndex   = Math.floor(Math.random() * total);

  while (secondIndex === firstIndex) {
    secondIndex = Math.floor(Math.random() * total);
  }

  cy.wrap(options[firstIndex]).click({ force: true });
  cy.wait(500);

  cy.get(this.locators.pg_select_SAF).click({ force: true });
  cy.wait(500);

  cy.wrap(options[secondIndex]).click({ force: true });
});
  }

  fillproductSAF1() {

     cy.get(this.locators.product_select_SAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.product_select_PAF).click({force:true});
  cy.wait(500);

});
  }

  fillsubproductSAF1() {
   cy.get(this.locators.subproduct_select_SAF).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  cy.get(this.locators.subproduct_select_SAF).click({force:true});
  cy.wait(500);

});
  }

  fillproductgroupSAF2() {
    cy.get(this.locators.pg_select_SAF).click({force:true});
    cy.wait(2000);
    cy.get('.ng-dropdown-panel .ng-option').contains('Loans Products').click({force:true});
    cy.wait(2000);
  }

  fillproductSAF2() {
    cy.get(this.locators.product_select_SAF).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Vehicle Loan').click({force:true});
    cy.wait(2000);
  }

  fillsubproductSAF2() {
    cy.get(this.locators.subproduct_select_SAF).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Bike').click({force:true});
    cy.wait(2000);
  }

  fillsubproductSAF3() {
    cy.get(this.locators.subproduct_select_SAF).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Car').click({force:true});
    cy.wait(2000);
  }

  fillproductgroupSAF4() {
     cy.get(this.locators.pg_select_SAF).click({force:true});
    cy.wait(2000);
    cy.get('.ng-dropdown-panel .ng-option').contains('Loans Products').click({force:true});
    cy.wait(2000);
  }

  fillproductSAF4() {
    cy.get(this.locators.product_select_SAF).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Vehicle Loan').click({force:true});
    cy.wait(2000);
  }

  fillsubproductSAF4() {
    cy.get(this.locators.subproduct_select_SAF).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Bike').click({force:true});
    cy.wait(2000);
  }

  ClickonallocationUAAOS(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSFailed).select(Status);
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSsubmit).click({force:true});
    cy.wait(2000);

  }

  ClickonallocationSUS(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click({force:true});
    
    cy.get("a[title='Allocation Owner Upload Status']").click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUSFailed).select("Processed");
    cy.wait(2000);
    cy.get(this.locators.clickonSUSsubmit).click({force:true});
    cy.wait(2000);
    cy.contains('Search Result').scrollIntoView().should('exist');

  }

  ClickonallocationSAS() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSAS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSearchSAS).click({ force: true });
    cy.wait(2000);
  }

  ClickonallocationSAS1() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSAS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.TransactionID).type('@12345#');
    cy.wait(2000);
    cy.get(this.locators.clickonSearchSAS).click({ force: true });
    cy.wait(2000);
  }

  ClickonallocationSAS2(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSAS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSFailed).select("Processed");
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSsubmit).click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.showresultSAS2).select('50');
    // cy.wait(2000);
  }

  ClickonallocationSAS3(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSAS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSFailed).select("Processed");
    cy.wait(2000);
    cy.get(this.locators.fillfilename).type('Mumbai');
    cy.wait(2000);
    // cy.get(this.locators.filluploaddate).click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.enterdate).click({force:true});
    // cy.wait(2000);
    cy.get(this.locators.TransactionID).type('1234568');
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSsubmit).click({force:true});
    cy.wait(2000);

  }

  ClickonallocationSUS1() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUSSearch).click({ force: true });
    cy.wait(2000);
  }

  ClickonallocationSUS2() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.TransactionID).type('@12345#');
    cy.wait(2000);
    cy.get(this.locators.clickonSUSSearch).click({ force: true });
    cy.wait(2000);
  }

  ClickonallocationSUS3(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUSFailed1).select(Status);
    cy.wait(2000);
    cy.get(this.locators.clickonSUSSearch).click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.showresultSUS3).select('50');
    cy.wait(2000);
  }

  ClickonallocationSUS3(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUSFailed).select("Failed");
    cy.wait(2000);
    cy.get(this.locators.fillfilenameSUS).type('Mumbai');
    cy.wait(2000);
    cy.get('#Fileuploaddate').click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.enterdate).click({force:true});
    // cy.wait(2000);
    cy.get('.today-date').click({force:true});
    cy.get(this.locators.TransactionID).type('1234568');
    cy.wait(2000);
    cy.get(this.locators.clickonSUSsubmit).click({force:true});
    cy.wait(2000);

  }

  ClickonallocationUAAOS() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOS1).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.clickonSearchSAS).click({ force: true });
    cy.wait(2000);
  }

  ClickonallocationUAAOS1() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOS1).click({force: true} );
    cy.wait(2000);
    cy.get(this.locators.TransactionID).type('@12345#');
    cy.wait(2000);
    cy.get(this.locators.clickonSUSSearch).click({ force: true });
    cy.wait(2000);
  }

  ClickonallocationUAAOS2(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOS1).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.clickonSUSFailed1).select("Processed");
    cy.wait(2000);
    cy.get(this.locators.clickonSUSSearch).click({ force: true });
    cy.wait(2000);
    // cy.get(this.locators.showresultSUS3).select('50');
    // cy.wait(2000);
  }

  ClickonallocationUAAOS3() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOS1).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSFailed).select("Processed");
    cy.wait(2000);
    cy.get(this.locators.fillfilename).type('Mumbai');
    cy.wait(2000);
    cy.get(this.locators.filluploaddate).click({force:true});
    cy.wait(2000);
   cy.get('.today-date').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.TransactionID).type('1234568');
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSsubmit).click({force:true});
    cy.wait(2000);
    cy.contains('Info! No results found!').scrollIntoView().should('exist');
  }

  ClickonallocationPUS() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPUS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPUSFailed).select("Partially Processed");
    cy.wait(2000);
    cy.get(this.locators.clickonSUSsubmit).click({force:true});
    cy.wait(2000);

  }

  ClickonPrmryAllocationByFltrsrch() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    cy.contains("Bucket Filter").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get('#currentdpd').type("@#$%")
    cy.wait(2000);
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
    cy.get(".ngx-toastr").then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonPABFdpd() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    //cy.get("accordion-group[heading='Bucket Filter'] button[type='button']").click({force:true});
    cy.wait(2000);
     cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get('#Dellstring').type('@@');
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
    cy.get(".ngx-toastr").then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonPABFDellstring() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get("#customername").type('##');
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
    cy.get(".ngx-toastr").then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonPABFotherField() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AccNumber).type('##');
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
    cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonPABFotrfldAccNm() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    //cy.get('[heading="Other Filter"] > .panel > .panel-heading > .panel-title > .accordion-toggle > .btn').click({ force: true });
    cy.wait(2000);
     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
    cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonPABF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AccNumber).type('  ');
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
    cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonPAallocate() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);

    cy.get(this.locators.pg_select_SAF).click({force:true});
cy.wait(500);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    // Click option i
    cy.get('.ng-dropdown-panel .ng-option')
      .eq(i)
      .click({ force: true });

    cy.wait(400);

    // Re-open dropdown for next option
    cy.get(this.locators.pg_select_SAF).click({ force: true });
    cy.wait(300);
  }

});


     cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.BomBu).click({force:true});
    cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    cy.get('.ng-dropdown-panel .ng-option').eq(i).click({ force: true });

    cy.wait(1000);
    cy.get(this.locators.BomBu).click({ force: true });
    cy.wait(300);
  }

});

  cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.SAF_GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);


    cy.get(this.locators.allctedACCbtn).click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(10000);
   cy.get('enc-grid-select .form-check-input')
    .should('have.length.greaterThan', 0)
    .then(($checkboxes) => {
        const randomIndex = Math.floor(
            Math.random() * $checkboxes.length
        );

        cy.wrap($checkboxes.eq(randomIndex))
            .closest('label')
            .scrollIntoView()
            .click({ force: true });
    });
    cy.wait(2000);
    cy.get('#allocate').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.contains("TC Agent name or Agent name any one required").scrollIntoView().should("be.visible");

  }

  ClickonPAslctacc() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.allctedACCbtn).click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
   /**/
    //cy.get(this.locators.NextPage).click().click({force:true});
    // cy.get(':nth-child(1) > :nth-child(10) > .form-control-group > .form-check-group > label > #checked').click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.cancelbtn).click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.withoutTCerr).then(($el) => {
    //   const text = $el.text();
    //   cy.log(text);
    // })

  }

  ClickonPAcancelBtn() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.allctedACCbtn).click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
   /**/
    // //cy.get(this.locators.NextPage).click().click({force:true});
    // cy.get(':nth-child(1) > :nth-child(10) > .form-control-group > .form-check-group > label > #checked').click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.cancelbtn).click({force:true});
  }

  ClickonSecndryAlloctnByFltrsrch() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force:true});
    cy.wait(2000);
     cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.currentDPD).type('**');
    cy.wait(2000);
    cy.get('#searchAccount').click({force:true});
    cy.wait(2000);
    cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonSABFdpd() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force:true});
    cy.wait(2000);
    cy.contains('Bucket Filter').scrollIntoView().click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.dellstring).type('##');
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
    cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonSABFDellstring() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force:true});
    cy.wait(2000);
     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.CustomerName).type('##');
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
    cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonSABFotherField() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
cy.contains('Other Filter').scrollIntoView().click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.CustomerName).type('##');
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
   cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonSABFotrfldAccNm() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force:true});
    cy.wait(2000);
   cy.contains('Other Filter').scrollIntoView().click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.AccNumber).type('##');
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
   cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonSABF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    cy.contains("Bucket Filter").scrollIntoView().click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.BomBu).click({force:true});
    cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    cy.get('.ng-dropdown-panel .ng-option').eq(i).click({ force: true });

    cy.wait(1000);
    cy.get(this.locators.BomBu).click({ force: true });
    cy.wait(300);
  }

});


  }

  ClickonSAallocate() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SAllAccbtn).click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.searchBTN).click({ force: true });
    cy.wait(2000);
   cy.get('.toast-message').should("contain.text", "Please select mandatory filters: ProductGroup, Country, Bucket");
    cy.wait(2000);
  
  }

  ClickonAllocationSearchResult() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPAF).click().click({force:true});
    cy.wait(2000);
     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Unallocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
    /*cy.get('[role="alert"]').should(
      "contain.text",
      "No Results found!"
    )*/
    cy.get(':nth-child(2) > :nth-child(10) > input').click()
    cy.get(':nth-child(3) > :nth-child(10) > input').click()
  }

  ClickOnSearchResultAllocation() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.contains('Allocation Filters').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.contains("Agency Allocation by Filters").scrollIntoView().click({force:true});
    cy.wait(2000);
    //  cy.contains('Other Filter').scrollIntoView().click({force:true});
    // cy.wait(2000);
    cy.get('.panel-open > .panel > .panel-collapse > .panel-body > .row > :nth-child(1) > .form-control-group > .form-ng-select > .ng-select-container > .ng-arrow-wrapper').click({force:true});
    cy.wait(2000);
    cy.get('.ng-option:visible').eq(4).click({ force: true });
    cy.wait(2000);
    cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get('.panel-open > .panel > .panel-collapse > .panel-body > .row > app-hierarchy-form-field.col-lg-4 > .form-control-group > .form-ng-select > .ng-select-container > .ng-arrow-wrapper').click({force:true});
    cy.wait(2000);
    cy.get('.ng-option:visible').eq(1).click({ force: true });
    cy.wait(2000);
    cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get('.panel-open > .panel > .panel-collapse > .panel-body > .row > :nth-child(1) > .form-control-group > .form-ng-select > .ng-select-container > .ng-arrow-wrapper').click({force:true});
    cy.get('.ng-option:visible').eq(1).click({ force: true });
    cy.get('#unAllocated').click({force:true});
    cy.wait(2000);
    cy.get('#Allocated').click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.Allocated_Accounts).click({force:true});
    // cy.wait(2000);
    cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get('#accountno').type('43634534346');
    cy.wait(2000);
  //   cy.get(this.locators.Allocation_SearchResult).click()
  //  cy.get(':nth-child(1) > :nth-child(1) > .form-control-group > .form-check-group > label > enc-grid-select > .form-check-input').click()

  //   cy.wait(2000);
   cy.get('#search').click({force:true});
   cy.get(':nth-child(1) > :nth-child(1) > .form-control-group > .form-check-group > label > enc-grid-select > .form-check-input').click({force:true});
   cy.wait(2000);
    cy.get('#tcagencyname > .ng-select-container > .ng-arrow-wrapper').click({force:true});
     cy.get('.ng-option:visible').first().click({ force: true });
     cy.wait(2000);
    cy.get('#agencyname2 > .ng-select-container > .ng-arrow-wrapper').click({force:true});
     cy.get('.ng-option:visible').first().click({ force: true });
     cy.wait(2000);
   cy.get('#allocationExpiredate2').click({force:true});
cy.get('.today-date').click({force:true});

  }

  ClickOnAllocateButton() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPAF).click().click({force:true});
    cy.wait(2000);
     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Unallocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
    /*cy.get('[role="alert"]').should(
      "contain.text",
      "No Results found!"
    )*/
    cy.get(':nth-child(4) > :nth-child(10) > input').click()
    cy.wait(2000);
    cy.get(this.locators.Allocation_SearchResult).click()
    cy.get(this.locators.AllocateToAgency).click()
    cy.get(this.locators.TCAgency).type('test  10226');
    cy.wait(2000);
    // cy.get('#ngb-typeahead-2-0 > .ng-star-inserted').click;
    cy.get(this.locators.AgencyName).type('CWC 2023  11384');
    cy.wait(2000);
    // cy.get('#ngb-typeahead-1-0 > .ng-star-inserted').click;
    cy.get(this.locators.AllocateButton).click({force:true});


  }

  ClickOnAllocateButtonEmail() {

  }

  ClickOnCancelButton() {

    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPAF).click().click({force:true});
    cy.wait(2000);
     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Unallocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
    /*cy.get('[role="alert"]').should(
      "contain.text",
      "No Results found!"
    )*/
    cy.get(':nth-child(4) > :nth-child(10) > input').click()
    cy.wait(2000);
    cy.get(this.locators.Allocation_SearchResult).click()
    cy.get(this.locators.AllocateToAgency).click()
    cy.get(this.locators.TCAgency).type('test  10226');
    cy.wait(2000);
    // cy.get('#ngb-typeahead-2-0 > .ng-star-inserted').click;
    cy.get(this.locators.AgencyName).type('CWC 2023  11384');
    cy.wait(2000);
    // cy.get('#ngb-typeahead-1-0 > .ng-star-inserted').click;
    cy.get(this.locators.CancelButton).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.dashboardOnAllocation).should('be.visible')

  }

  ClickonSABFBucket() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({ force: true });
    cy.wait(2000);
     cy.get(this.locators.clickagntfiltr).click().click({force:true});
      cy.wait(2000);

       cy.get(this.locators.pg_select_SAF).click({force:true});
cy.wait(500);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    // Click option i
    cy.get('.ng-dropdown-panel .ng-option')
      .eq(i)
      .click({ force: true });

    cy.wait(400);

    // Re-open dropdown for next option
    cy.get(this.locators.pg_select_SAF).click({ force: true });
    cy.wait(300);
  }

});


     cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.BomBu).click({force:true});
    cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    cy.get('.ng-dropdown-panel .ng-option').eq(i).click({ force: true });

    cy.wait(1000);
    cy.get(this.locators.BomBu).click({ force: true });
    cy.wait(300);
  }

});

  cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.SAF_GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.currentDPD).type('abcd');
    // cy.wait(2000);
    // cy.get(this.locators.dellstring).type('abcedf');
    // cy.wait(2000);
    // cy.get(this.locators.BOMBucket).select('All');
    // cy.wait(2000);

  }

  ClickonSABFGeography() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
      cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.SAF_GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SAF_GF_region).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('South').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SAF_GF_state).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Tamilnadu').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SAF_GF_city).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Chennai').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SAF_GF_branch).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Chennai Main').click({force:true});
    cy.wait(2000);
  }

  ClickonSABFotherFilter() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force:true});
    cy.wait(2000);
     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.CustomerName).type('Sandeep');
    cy.wait(2000);
    cy.get(this.locators.AccountNumber).type('LXBNG33820211284975');

  }

  ClickonSAFAllocation() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.SAF_Unallocated_Accounts).click({ multiple: true });
    cy.wait(2000);
    cy.get(this.locators.SAF_Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
    //cy.get(':nth-child(2) > :nth-child(10) > input').click()
    //cy.get(':nth-child(3) > :nth-child(10) > input').click()
  }

  ClickOnSearchResultAllocationSAF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    
    cy.get(this.locators.SAF_Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
    // cy.get('[role="alert"]').should(
    //   "contain.text",
    //   "Please try again later"
    // )
    // cy.get(':nth-child(2) > :nth-child(10) > input').click()
    // cy.get(':nth-child(3) > :nth-child(10) > input').click()
    // cy.wait(2000);
    // cy.get(this.locators.Allocation_SearchResult).click()
    // cy.get(this.locators.AllocateToAgency).click()
    // cy.get(this.locators.TCAgency).type('Tirupati Travels');
    // cy.get(this.locators.AgencyName).type('Dev Electronics');
    // cy.get(this.locators.AGencyExpirayDate).click({force:true});
    // cy.get(':nth-child(5) > :nth-child(8) > .ng-star-inserted').click({force:true});

  }

  ClickOnAllocateButtonSAF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SAF_Unallocated_Accounts).click({ multiple: true });
    cy.wait(2000);
    cy.get(this.locators.SAF_Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
    cy.get('[role="alert"]').should(
      "contain.text",
      "Please try again later"
    )
    /*cy.get(':nth-child(4) > :nth-child(10) > input').click({ multiple: true })
    cy.wait(2000);
    cy.get(this.locators.Allocation_SearchResult).click()
    cy.get(this.locators.AllocateToAgency).click()
    cy.get(this.locators.TCAgency).type('test  10226');
    cy.wait(2000);
    // cy.get('#ngb-typeahead-2-0 > .ng-star-inserted').click;
    //cy.get(this.locators.AgencyName).type('CWC 2023  11384');
    cy.wait(2000);
    cy.get(this.locators.AGencyExpirayDate).click({force:true});
    cy.get(':nth-child(5) > :nth-child(8) > .ng-star-inserted').click({force:true});
    cy.wait(2000);
    // cy.get('#ngb-typeahead-1-0 > .ng-star-inserted').click;
    cy.get(this.locators.AllocateButton).click({ multiple: true });*/

  }

  

  ClickOnCancelButtonSAF() {

    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Secondryallctn).click({force: true});
    cy.wait(2000);
    //cy.get(this.locators.SAF_Unallocated_Accounts).click({ multiple: true });
    cy.wait(2000);
    cy.get(this.locators.SAF_Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
    // cy.get('[role="alert"]').should(
    //   "contain.text",
    //   "Please try again later"
    // )
    cy.get(':nth-child(1) > :nth-child(1) > .form-control-group > .form-check-group > label > #checked').click()
    cy.wait(2000);
    cy.get(this.locators.Allocation_SearchResult).click()
    cy.get(this.locators.AllocateToAgency).click()
    cy.get(this.locators.TCAgency).type('test  10226');
    cy.wait(2000);
    // cy.get('#ngb-typeahead-2-0 > .ng-star-inserted').click;
    cy.get(this.locators.AgencyName).type('CWC 2023  11384');
    cy.wait(2000);
    // cy.get('#ngb-typeahead-1-0 > .ng-star-inserted').click;
    cy.get(this.locators.CancelButton).click({force:true});
    cy.wait(3000);
    cy.get(this.locators.dashboardOnAllocation).should('be.visible')

  }

  ClickonPrmryAllocationStatus() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.PrimaryAS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.filename).type('a');
    cy.wait(2000);
    cy.get(this.locators.searchButton).click({ force: true });
    cy.wait(2000);
    // cy.get(this.locators.filtererr).then(($el) => {
    //   const text = $el.text();
    //   cy.log(text);
    // })

  }

  ClickonPrmryAllocationStatusInvalidTrans() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.PrimaryAS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.TID).type('@ABCD!%');
    cy.wait(2000);
    cy.get(this.locators.searchButton).click({ force: true });
    cy.wait(2000);
    cy.contains("Invalid request payload").should("be.visible");
    cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonPrimaryAllocationStatus(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.PrimaryAS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSFailed).select(Status);
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSsubmit).click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.showresultSAS2).select('50');
    // cy.wait(2000);
    // cy.get(this.locators.clickonUAAOSFailed).select('Failed');
    // cy.wait(2000);
  }


  ClickonPrimaryAllocationStatus1(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.PrimaryAS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.FilenamePAS).type('PrimaryAgency');
    cy.wait(2000);
    cy.get('#fileuploaddate').click({force:true});
    cy.wait(2000);
   cy.get('.today-date').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSFailed).select(Status);
    cy.wait(2000);
    cy.get(this.locators.TID).type('ABC12345DEFG');
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSsubmit).click({force:true});
    cy.wait(2000);
  }

  ClickonallocationUAAO() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBU).click({force:true});
    cy.wait(2000);
    cy.contains('Allocation Owner Bulk Upload Account Level').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ProductGroupUAAO).click({force:true});
    cy.wait(2000);
    cy.get('.ng-dropdown-panel .ng-option').contains('Consumer Loan').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.ProductUAAO).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Unsecured').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.SubproducUAAO).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Personal Loan').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.ClickonNotAllocatedAgency).click({force:true});
    cy.wait(2000)
    cy.get('#downloadAccounts').click({force:true});
    cy.wait(2000);
    cy.get('[role="alert"]').contains('Please select mandatory filters: Country, Bucket');
 cy.wait(2000);

  }

  ClickonallocationPUS1(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPUS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.statusfailed).select('Failed');
    cy.wait(2000);
    cy.get(this.locators.clickonPUSSearch).click({ force: true });
    cy.wait(2000);
    
    // cy.get(this.locators.filtererr).then(($el) => {
    //   const text = $el.text();
    //   cy.log(text);
    // })

  }

  ClickonallocationPUS2(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPUS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.TransactionIDPUS).type('#%$ABCDAE@');
    cy.wait(2000);
    cy.get(this.locators.clickonPUSSearch).click({ force: true });
    cy.wait(2000);
    cy.contains("Error! Invalid request payload.").should("be.visible");
    cy.get('.ngx-toastr').then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  ClickonallocationPUS3(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonPUS).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSFailed).select(Status);
    cy.wait(2000);
    cy.get(this.locators.clickonPUSSearch).click({ force: true });
    cy.wait(2000);
    // cy.get(this.locators.showresultSUS3).select('50');
    // cy.wait(2000);

  }

  ClickonallocationPUS4(Status) {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(400);
    cy.get(this.locators.clickagntfiltr).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.fillfilename).type('Mumbai');
    cy.wait(2000);
    cy.get(this.locators.clickonUAAOSFailed).select(Status);
    cy.wait(2000);
    cy.get(this.locators.filluploaddate).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.enterdate).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.TransactionID).type('682200000127498');
    cy.wait(2000);
    cy.get(this.locators.clickonPUSSearch).click({ force: true });
    cy.wait(2000);

  }

  ClickonallocationPUS67() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(400);
    cy.get(this.locators.clickagntfiltr).click().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.pg_select_SAF).click({force:true});
cy.wait(500);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    // Click option i
    cy.get('.ng-dropdown-panel .ng-option')
      .eq(i)
      .click({ force: true });

    cy.wait(400);

    // Re-open dropdown for next option
    cy.get(this.locators.pg_select_SAF).click({ force: true });
    cy.wait(300);
  }

});


     cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.BomBu).click({force:true});
    cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    cy.get('.ng-dropdown-panel .ng-option').eq(i).click({ force: true });

    cy.wait(1000);
    cy.get(this.locators.BomBu).click({ force: true });
    cy.wait(300);
  }

});

  cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.SAF_GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);

    cy.get('#unAllocated').click({force:true});
    cy.wait(2000);
    cy.get('#searchAccount').click({force:true});
    cy.wait(11000);
   cy.get(':nth-child(1) > :nth-child(1) > .form-control-group > .form-check-group > label > enc-grid-select > .form-check-input').click({force:true});
    cy.wait(2000);
    cy.get('#TcagentName').type("A");
    cy.wait(2000);

 cy.get('.ng-option').then($items => {
  const count = $items.length;
  const randomIndex = Math.floor(Math.random() * count);

  cy.wrap($items[randomIndex]).click({ force: true });
});

  cy.wait(2000);
    cy.get('#Agentname').type("A");
    cy.wait(2000);
   
    
    cy.get('.ng-option').then($items => {
  const count = $items.length;
  const randomIndex = Math.floor(Math.random() * count);

  cy.wrap($items[randomIndex]).click({ force: true });
});
  cy.wait(2000);

    cy.get('#AllocationExpireDate2').type("01/05/2025");
    cy.wait(2000);
    cy.get('#allocate').click({force:true});
  }

  ClickonallocationPUS68() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(400);
    cy.get(this.locators.clickagntfiltr).click().click({force:true});
    cy.wait(2000);

        cy.get(this.locators.pg_select_SAF).click({force:true});
cy.wait(500);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    // Click option i
    cy.get('.ng-dropdown-panel .ng-option')
      .eq(i)
      .click({ force: true });

    cy.wait(400);

    // Re-open dropdown for next option
    cy.get(this.locators.pg_select_SAF).click({ force: true });
    cy.wait(300);
  }

});


     cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.BomBu).click({force:true});
    cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    cy.get('.ng-dropdown-panel .ng-option').eq(i).click({ force: true });

    cy.wait(1000);
    cy.get(this.locators.BomBu).click({ force: true });
    cy.wait(300);
  }

});

  cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.SAF_GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);


    cy.get('#unAllocated').click({force:true});
    cy.wait(2000);
    cy.get('#searchAccount').click({force:true});
    cy.wait(11000);
    cy.get(':nth-child(1) > :nth-child(1) > .form-control-group > .form-check-group > label > enc-grid-select > .form-check-input').click({force:true});
    cy.wait(2000);
    // cy.get('#AllocateToAgency').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get('#TcagentName').type("A");
    cy.wait(2000);
   cy.get('.ng-option').then($items => {
  const count = $items.length;
  const randomIndex = Math.floor(Math.random() * count);

  cy.wrap($items[randomIndex]).click({ force: true });
});

    cy.get('#Agentname').type("A");
    cy.wait(2000);
   cy.get('.ng-option').then($items => {
  const count = $items.length;
  const randomIndex = Math.floor(Math.random() * count);

  cy.wrap($items[randomIndex]).click({ force: true });
});

    cy.get('#AllocationExpireDate2').type("01/05/2025");
    cy.wait(2000);
    cy.get('#allocate').click({force:true});
  }

  ClickOnSearchResultAllocationSABF() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSABF).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get('.btn-outline-primary').click()
    cy.wait(2000);
    // cy.get('[role="alert"]').should(
    //   "contain.text",
    //   "Please try again later"
    // )
    /*cy.get(':nth-child(2) > :nth-child(10) > input').click()
    cy.wait(2000);
    cy.get('.buttons_set > #upload').click({force:true});
    cy.wait(2000);*/
    // cy.get(this.locators.filtererr).then(($el) => {
    //   const text = $el.text();
    //   cy.log(text);
    // })

  }

  ClickOnSearchResultAllocationSABF1() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSABF).click().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.pg_select_SAF).click({force:true});
cy.wait(500);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    // Click option i
    cy.get('.ng-dropdown-panel .ng-option')
      .eq(i)
      .click({ force: true });

    cy.wait(400);

    // Re-open dropdown for next option
    cy.get(this.locators.pg_select_SAF).click({ force: true });
    cy.wait(300);
  }

});

   cy.contains('Bucket Filter').scrollIntoView().click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.BomBu).click({force:true});
    cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {


    cy.get('.ng-dropdown-panel .ng-option').eq(i).click({ force: true });
    cy.wait(1000);
    cy.get(this.locators.BomBu).click({ force: true });
    cy.wait(300);
  }

});

// cy.contains('Geography Filter').scrollIntoView().click({force:true});
//     cy.wait(2000);

//      cy.get(this.locators.SAF_GF_country).click({force:true});
//     cy.wait(2000);
//      cy.get('.ng-dropdown-panel .ng-option').contains('Japan').click({force:true});
//     cy.wait(2000);

    //  cy.contains('Other Filter').scrollIntoView().click({force:true});
    // cy.wait(2000);
    cy.get(this.locators.Unallocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);


  cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.SAF_GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);
     cy.get(this.locators.SearchOF).click()
    cy.wait(12000);
    cy.contains('Search Results').scrollIntoView().should('exist');
    cy.wait(2000);
    cy.contains('View Summary').scrollIntoView().should('exist');
  }

  ClickOnSearchResultAllocationSABF2() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonSABF).click().click({force:true});
    cy.wait(2000);
  
    cy.get(this.locators.Unallocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click()
    cy.wait(2000);
cy.get('.ngx-toastr').contains('Warning! Please select mandatory filters: ProductGroup, Country, Bucket');
  cy.wait(2000);

} 
  downloadAgencyUnallocationbatch() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickonABU).click({force:true});
    cy.wait(2000);
    cy.contains('Agency Bulk Deallocation Account Level').click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.UnAllocation_Primary).select('Deallocation Template');
    cy.get('#downloadTemplate').click({force: true});
    cy.wait(2000);
  }

  uploadAgencyUnallocationBatchFiledAgency() {
  const filePath = 'Cypress/fixtures/UnAllocation_acclevel.xlsx';

  cy.get(this.locators.allocation).click({force:true});
  cy.wait(2000);
  cy.get(this.locators.ClickonABU).click({force:true});
  cy.wait(2000);
  cy.contains('Agency Bulk Deallocation Account Level').click({force:true});
  cy.wait(2000);
  cy.get(this.locators.UnAllocation_Radio_FiledAgency).click({force:true});
  cy.wait(2000);
  cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
  cy.wait(2000);
  cy.get(this.locators.ConnfirmUpload).click({force:true});
  cy.wait(2000);
  cy.get(this.locators.ClickOnOK).click({force:true});

  // Extract Transaction ID and continue the process
  cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
    cy.log(`Popup text: ${popupText}`);

    const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
    const transactionID = transactionIdMatch?.[1]; // Optional chaining to safely access match

    cy.log(`Transaction ID: ${transactionID}`);

    cy.get(':nth-child(1) > .sub-nav-list > :nth-child(6) > a').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_TransactionID).type(transactionID);
    cy.wait(2000);
    cy.get('#search').click({force:true});
    cy.wait(2000);
    cy.get('tbody > tr > :nth-child(4)').contains('Failed').scrollIntoView().should('be.visible');
     cy.wait(2000);
  });
}


  uploadAgencyUnallocationBatchTelecallingAgency() {
    const filePath = 'Cypress/fixtures/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickonABU).click({force:true});
    cy.wait(2000);
    cy.contains('Agency Bulk Deallocation Account Level').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Radio_Telecalling).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);

    cy.get('#upload').click({force:true});
    cy.wait(2000);
    
    cy.get(this.locators.ClickOnOK).click({force:true});

    cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);

      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        cy.log(`Transaction ID: ${transactionIdMatch[1]}`);
        const TransactionID = transactionIdMatch;
      }
    });
  }

  uploadAgencyUnallocationBatchWithoutUnAllocationAgency() {
    const filePath = 'Cypress/fixtures/UnAllocati@$on_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
   cy.contains('Agency Bulk Deallocation Customer Level').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get("#AttachedFile").selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get(this.locators.Click_UploadBtn).click({ force: true });
    cy.wait(2000);
    cy.get('#confirm-dialog-okay').click({force:true});
    cy.wait(2000);
    cy. contains('Filename should not contain any special characters', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
    });
  }

  uploadAgencyUnallocationBatchInvalidFile() {
    const filePath = 'Cypress/fixtures/AllocationToOwner.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Batch).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.contains("Agency Bulk Deallocation Account Level").scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Radio_FiledAgency).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get(this.locators.ConnfirmUpload).click({force:true});
    cy.contains('File Uploaded Successfully', { timeout: 7000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        const transactionId = transactionIdMatch[1];
        cy.log(`Transaction ID: ${transactionId}`);
        cy.wait(2000);
        Cypress.env('transactionID', transactionId);
        cy.wait(2000);
        cy.get(this.locators.allocation).click({force:true});
        cy.wait(2000);
        cy.get(this.locators.PrimaryUnAllocationStatus).click().click({force:true});
        cy.wait(5000);
        const transactionID = Cypress.env('transactionID', transactionId);
        cy.get("#transactionid").type(transactionID);
        cy.wait(2000);
        cy.get(this.locators.clickonPUSSearch).click({ force: true });
        cy.wait(2000);
        cy.get('tbody > :nth-child(1) > :nth-child(4)').invoke('text').then((text) => {
          cy.log(`Extracted Text: ${text}`);
          expect(text.trim()).to.equal('Invalid File Format');
        });
      }
    });

  }

  uploadAgencyUnallocationCancelUpload() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.contains("Agency Bulk Deallocation Account Level").scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Radio_FiledAgency).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.cancelbtn).click({force:true});
  }

  uploadAgencyUnallocationBatchWrongAccountNo() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force: true});
    cy.wait(2000);
    cy.contains("Agency Bulk Deallocation Account Level").scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Radio_FiledAgency).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOK).click({force:true});
    cy.wait(2000);
    //cy.get(this.locators.ClickOnOK).click({force:true});
    cy.contains('File Uploaded Successfully', { timeout: 7000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        const transactionId = transactionIdMatch[1];
        cy.log(`Transaction ID: ${transactionId}`);
        cy.wait(2000);
        Cypress.env('transactionID', transactionId);
        cy.wait(2000);
        cy.get(this.locators.allocation).click({force:true});
        cy.wait(2000);
        cy.get(this.locators.ClickOnABAL).click({force:true});
        cy.wait(2000);
        cy.get(this.locators.PrimaryUnAllocationStatus).click().click({force:true});
        cy.wait(5000);
        const transactionID = Cypress.env('transactionID', transactionId);
        cy.get("#transactionid").type(transactionID);
        cy.wait(2000);
        cy.get(this.locators.clickonPUSSearch).click({ force: true });
        cy.wait(2000);
        cy.get('tbody > :nth-child(1) > :nth-child(4)').invoke('text').then((text) => {
          cy.log(`Extracted Text: ${text}`);
          expect(text.trim()).to.equal('Failed');
        });
      }
    });
  }

  uploadAgencyUnallocationCancelUploadAndAgainUpload() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.contains("Agency Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Radio_FiledAgency).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.cancelbtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Radio_Telecalling).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOK).click({force:true});

    cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);

      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        cy.log(`Transaction ID: ${transactionIdMatch[1]}`);
        const TransactionID = transactionIdMatch;
      }
    });
  }

  uploadAgencyUnallocationBatchInvalidFileFormat() {
    const filePath = 'Cypress/fixtures/AllocationToOwner.docx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.contains("Agency Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Radio_FiledAgency).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.contains('You can only upload the file with extension xls or xlsx', { timeout: 7000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
    });

  }

  downloadCollectorUnallocationbatch() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.contains("Agent Bulk Deallocation Account Level").click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.UnAllocation_Primary).select('Deallocation Template');
    cy.get('#downloadTemplate').click({force:true});
    cy.wait(2000);
  }

  uploadCollectorUnallocationBatchAgenct() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBU).click({force: true});
    cy.wait(2000);
   cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get('.form-radio-group > :nth-child(2) > .ng-untouched').click({force:true});
    //cy.get(this.locators.CAradiobtnagent).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.get(this.locators.ClickOnOK).click({force:true});

    cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);

      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        cy.log(`Transaction ID: ${transactionIdMatch[1]}`);
        const TransactionID = transactionIdMatch;
      }
    });
  }

  uploadCollectorUnallocationBatchTelecaller() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.get(this.locators.ClickAGBU).click({force: true});
    cy.wait(2000);
   cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(':nth-child(3) > .ng-untouched').click({force:true});
    //cy.get(this.locators.CAradiobtntelec).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
   cy.get(this.locators.ClickOnOK).click({force:true});

    cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);

      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        cy.log(`Transaction ID: ${transactionIdMatch[1]}`);
        const TransactionID = transactionIdMatch;
      }
    });
  } 

  uploadCollectorUnallocationBatchStaff() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBU).click({force: true});
    cy.wait(2000);
   cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get('.form-radio-group > :nth-child(1) > .ng-untouched').click({force:true});
    //cy.get(this.locators.CAradiobtnstaff).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.get(this.locators.ClickOnOK).click({force: true});

    cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);

      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        cy.log(`Transaction ID: ${transactionIdMatch[1]}`);
        const TransactionID = transactionIdMatch;
      }
    });
  }

  uploadCollectorUnallocationBatchWithoutUnAllocation() {
    const filePath = 'Cypress/fixtures/UnAllocati@$on_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadallocation).click({force: true});
    cy.wait(2000);
    cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    // cy.get('.allocation > :nth-child(2) > :nth-child(2) > .sub-nav-list > :nth-child(3) > a').click({force:true});
    // cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get(this.locators.Click_UploadBtn).click({ force: true });
    cy.wait(2000);
    cy.get('#confirm-dialog-okay').click({force:true});
    cy.wait(2000);
    cy. contains('Filename should not contain any special characters', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
    });
  }

  uploadCollectorUnallocationBatchInvalidFile() {
    const filePath = 'Cypress/fixtures/AllocationToOwner.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadallocation).click({force: true});
    cy.wait(2000);
    cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.CAradiobtnagent).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.get("#confirm-dialog-okay").click({force:true});
    cy.contains('File Uploaded Successfully', { timeout: 7000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        const transactionId = transactionIdMatch[1];
        cy.log(`Transaction ID: ${transactionId}`);
        cy.wait(2000);
        Cypress.env('transactionID', transactionId);
        cy.wait(2000);
        cy.get(this.locators.allocation).click({force:true});
        cy.wait(2000);
        cy.contains('Agent Deallocation Status').scrollIntoView().click({force:true});
        cy.wait(20000);
        const transactionID = Cypress.env('transactionID', transactionId);
        cy.get(this.locators.UnAllocation_TransactionID).type(transactionID);
        cy.wait(2000);
        cy.get(this.locators.clickonPUSSearch).click({ force: true });
        cy.wait(2000);
        
      }
    });

  }

  uploadCollectorUnallocationCancelUpload() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
      cy.get(this.locators.uploadallocation).click({force: true});
    cy.wait(2000);
    cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.CAradiobtnagent).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.get('#confirm-dialog-cancel').click({force:true});
  }

  uploadCollectorUnallocationBatchWrongAccountNo() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
     cy.get(this.locators.uploadallocation).click({force: true});
    cy.wait(2000);
    cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.wait(2000);
    cy.get(this.locators.CAradiobtnagent).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.get('#confirm-dialog-okay').click({force:true});
    cy.contains('File Uploaded Successfully', { timeout: 7000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        const transactionId = transactionIdMatch[1];
        cy.log(`Transaction ID: ${transactionId}`);
        cy.wait(2000);
        Cypress.env('transactionID', transactionId);
        cy.wait(2000);
        cy.get(this.locators.allocation).click({force:true});
        cy.wait(2000);
        cy.contains('Agent Deallocation Status').scrollIntoView().click({force:true});
        cy.wait(2000);
        const transactionID = Cypress.env('transactionID', transactionId);
        cy.get(this.locators.UnAllocation_TransactionID).type(transactionID);
        cy.wait(2000);
        cy.get(this.locators.clickonPUSSearch).click({ force: true });
        cy.wait(2000);
        cy.get('tbody > tr > :nth-child(4)').invoke('text').then((text) => {
          cy.log(`Extracted Text: ${text}`);
          expect(text.trim()).to.equal('Failed');
       });
      }
    });
  }

  uploadCollectorUnallocationCancelUploadAndAgainUpload() {
    const filePath = 'Cypress/downloads/UnAllocation_acclevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
   cy.get(this.locators.uploadallocation).click({force: true});
    cy.wait(2000);
    cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.CAradiobtnstaff).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.cancelbtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.CAradiobtnagent).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#upload').click({force:true});
    cy.get('#confirm-dialog-okay').click({force:true});

    cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);

      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        cy.log(`Transaction ID: ${transactionIdMatch[1]}`);
        const TransactionID = transactionIdMatch;
      }
    });
  }

  uploadCollectorUnallocationBatchInvalidFileFormat() {
    const filePath = 'Cypress/fixtures/AllocationToOwner.docx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadallocation).click({force: true});
    cy.wait(2000);
    cy.contains("Agent Bulk Deallocation Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.CAradiobtnagent).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.contains('You can only upload the file with extension xls or xlsx', { timeout: 7000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
    });
  }

  ClickonUploadAgencyAllocationBatch() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click()
    cy.wait(2000);
    cy.contains('Allocation Owner Bulk Upload Account Level').scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.get('#downloadAccounts').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.DownloadErr).then(($el) => {
      const text = $el.text();
      cy.log(text);
    })
  }

  ClickonUAABvalidationCheck() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click({force:true});
    cy.wait(2000);
    cy.contains('Allocation Owner Bulk Upload Account Level').scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.get('#Allocationtype').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UAABUpload).should('exist').attachFile('AllocationToOwner.docx');
    cy.wait(2000);
    // cy.get(this.locators.uploadextensionErr).then(($el) => {
    //   const text = $el.text();
    //   cy.log(text);
    // })
  }

  ClickonUAABChangedFilterValue() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBU).click({force: true} );
    cy.wait(2000);
    cy.contains('Agency Bulk Allocation Account Level').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.pg_select).click({force:true});
    cy.wait(2000);
    cy.get('.ng-dropdown-panel .ng-option').contains('Consumer Loan').click({ force: true });
    cy.wait(2000);
    
 cy.get(this.locators.UAABbucket).click({force:true});
cy.wait(500);

cy.get('.ng-dropdown-panel .ng-option').then($options => {
  const total = $options.length;

  for (let i = 0; i < total; i++) {

    cy.get('.ng-dropdown-panel .ng-option')
      .eq(i)
      .click({ force: true });

    cy.wait(300);
    cy.get(this.locators.UAABbucket).click({ force: true });
    cy.wait(300);
  }
});


    cy.get(this.locators.UAABCountry).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('India').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.UAABRegion).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('South').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.UAABState).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Tamilnadu').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.UAABCity).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Chennai').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.UAABbranch).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Chennai Main').click({ force: true });
    cy.wait(2000);
    cy.get('#downloadAccounts').click({ force: true });
    cy.wait(2000);
    //cy.get(this.locators.UAABbucket).select('4: 2');
    //cy.wait(2000);
    //cy.get(this.locators.DownloadAcc).click({ force: true });
    cy.wait(2000);
    cy.contains("Search Result").scrollIntoView().should('exist');

  }

  ClickonUAABuploadCheck() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click()
    cy.wait(2000);
    cy.get(this.locators.UAABUpload).should('exist').attachFile('AllocationToOwner.xlsx');
    cy.wait(2000);
    cy.get(this.locators.UAABUploadfile).then(($el) => {
      const text = $el.text();
      cy.log(text);
    })
  }

  ClickonUCABDownloadAcc() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBU).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBA).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.DownloadAcc).click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.DownloadErr).then(($el) => {
      const text = $el.text();
      cy.log(text);
    })
  }

  ClickonUCABvalidationCheck() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.collectorallocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.CAradiobtnagent).click()
    cy.wait(2000);
    cy.get(this.locators.CAupload).should('exist').attachFile('ENCollectSecondaryAllocationAgent.docx');

  }


  downloadAgencyallocationbatch() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get("#nav-item-2-allocation-owner-bulk-upload").click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.Clickallocationownerbulkupload).click({force:true});
    // cy.wait(2000);
    cy.contains('Allocation Owner Bulk Upload Account Level').scrollIntoView().click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.Allocation_Primary).select('Allocation Template For Allocation Owner');
    //cy.get(this.locators.ClickonAllocationOwner).click({force:true});
    cy.get('#downloadTemplate3').click({force:true});
    cy.wait(2000);
  }

  UploadFilledAgencyLevelAllocationFile() {
    const filePath = 'Cypress/downloads/AllocationToOwner.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click({force:true});
    cy.wait(2000);
    // cy.get(".allocation > :nth-child(2) > :nth-child(3) > .sub-nav-list > :nth-child(1) > a").click().click({force:true});
    // cy.wait(2000);
    cy.contains('Allocation Owner Bulk Upload Account Level').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickonAllocationOwner).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#fileUploadConfirmation').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOK).click({force:true});

    cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);

      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        cy.log(`Transaction ID: ${transactionIdMatch[1]}`);
        const TransactionID = transactionIdMatch;
      }
    });
  }

  downloadtemplateforallocation() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentBulk).click({force: true});
    cy.wait(2000);
    // cy.get(this.locators.SelectTemplateForCollectorAllocation).select('Allocation Template For Collection Staff');
    cy.get('#downloadTemplateType1').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.DownloadTemplateOfStaffLevelAllocationFile).click({force:true});
    cy.wait(2000);
  }

  uploadAgencyallocationBatchATA() {
    const filePath = 'Cypress/downloads/AllocationToOwner.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click( {force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentBulk).click({force: true});
    //cy.get(this.locators.UnAllocation_Radio_FiledAgency).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    // cy.get(this.locators.UploadConfirm).click({force:true});
    // cy.wait(2000);
    // cy.get('#confirm-dialog-okay').click({force:true});
    // cy.wait(2000);
    // cy.contains('File Uploaded Successfully', { timeout: 7000 }).invoke('text').then((popupText) => {
    //   cy.log(`Popup text: ${popupText}`);
    //   const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
    //   if (transactionIdMatch) {
    //     const transactionId = transactionIdMatch[1];
    //     cy.log(`Transaction ID: ${transactionId}`);
    //     cy.wait(2000);
    //     Cypress.env('transactionID', transactionId);
    //     cy.wait(2000);
    //     cy.get(this.locators.allocation).click({force:true});
    //     cy.wait(2000);
    //     cy.get(this.locators.PrimaryUnAllocationStatus).click().click({force:true});
    //     cy.wait(20000);
    //     const transactionID = Cypress.env('transactionID', transactionId);
    //     cy.get(this.locators.UnAllocation_TransactionID).type(transactionID);
    //     cy.wait(2000);
    //     cy.get(this.locators.clickonPUSSearch).click({ force: true });
    //     cy.wait(2000);
    //     // cy.get('.input-group > .form-control').invoke('text').then((text) => {
    //     //   cy.log(`Extracted Text: ${text}`);
    //     //   expect(text.trim()).to.equal('Invalid File Format');
    //    // });
    //   }
    // });
  }

  uploadAgencyallocationBatchATAClose() {
    const filePath = 'Cypress/downloads/AllocationToOwner.xlsx'
    cy.get("").click({force: true});
    cy.wait(2000);
    cy.get("#nav-item-2-agency-bulk-upload").click({force: true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Batch).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UnAllocation_Radio_FiledAgency).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get(this.locators.UploadConfirmCancel).click({force:true});
    cy.get('h3').invoke('text').then((text) => {
      cy.log(`Extracted Text: ${text}`);
      expect(text.trim()).to.equal('Agency Level UnAllocation');
    });
  }

  uploadCollectorallocationWithoutAllocation() {
    //const filePath = 'Cypress/downloads/AllocationToOwner.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAgentBulk).click({force: true});
    cy.wait(2000);
    //cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    //cy.contains('Please Select Proceed with allocation For', { timeout: 20000 }).invoke('text').then((popupText) => {
      //cy.log(`Popup text: ${popupText}`);
    //});
  }

  ClickonallocationUAAOAA() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.contains("Allocation Owner Bulk Upload Account Level").scrollIntoView().click({force:true});
    cy.wait(2000);
     cy.get(this.locators.ProductGroupUAAO).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Consumer Loan').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.ProductUAAO).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Unsecured').click({ force: true });
    cy.wait(2000);
    cy.get(this.locators.SubproducUAAO).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('Personal Loan').click({ force: true });
    cy.wait(2000);

 cy.get(this.locators.SelectBucket).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  // Re-open dropdown for next option
  cy.get(this.locators.SelectBucket).click({force:true});
  cy.wait(2000);

});

 cy.get(this.locators.SelectCountry).click({force:true});
cy.wait(1000);

cy.get('.ng-dropdown-panel .ng-option').each(($option, index) => {
  
  cy.wrap($option).click({ force: true });   // select option
  cy.wait(1000);

  // Re-open dropdown for next option
  cy.get(this.locators.SelectCountry).click({force:true});
  cy.wait(2000);

});

    cy.get(this.locators.ClickonAllocatedAgency).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnAgBAAccLevelDownBtn).click({force:true});
    cy.wait(2000);
    cy.contains('Search Result').scrollIntoView().click({force:true});

  }

  UploadFilledAgencyLevelAllocationFile290() {
    const filePath = 'Cypress/downloads/AllocationToOwner.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    //cy.get(this.locators.Allocation_Batch).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickonAllocationOwner).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#AllocationFileUpload > :nth-child(2) > .btn').click({force:true});
    cy.wait(2000);
    cy.get('#confirm-dialog-okay').click({force:true});

    cy.contains('File Uploaded Successfully', { timeout: 20000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);

      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        cy.log(`Transaction ID: ${transactionIdMatch[1]}`);
        const TransactionID = transactionIdMatch;
      }
    });
  }

  downloadAgencyAllocationbatch() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBU).click({force: true} );
    cy.wait(2000);
    cy.contains('Agency Bulk Allocation Account Level').scrollIntoView().click({force:true});
    // cy.get(this.locators.PrimaryAllocationTmplt).select('Allocation Template For Allocation Owner');
    cy.get('#downloadTemplate1').click({force:true});
    cy.wait(2000);
  }

  uploadAgencyAllocationBatchWrongAccountNo(filePath) {
  cy.get(this.locators.allocation).click({ force: true });
  cy.get(this.locators.ClickAGBU).click({ force: true });
  cy.contains('Agency Bulk Allocation Account Level')
    .scrollIntoView()
    .click({ force: true });
  cy.get(this.locators.Allocation_Radio_Allocation_Owner).click({ force: true });

  cy.get(this.locators.uploadfile).selectFile(
    {
      contents: filePath,
      fileName: 'AllocationToOwner_Accountlevel.xlsx',
      mimeType:
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    },
    { force: true }
  );

  cy.get('#fileUploadConfirmation').click({ force: true });
  cy.get(this.locators.ClickOnOK).click({ force: true });

  cy.contains('File Uploaded Successfully', { timeout: 10000 })
    .invoke('text')
    .then((popupText) => {
      const match = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      expect(match, 'transaction id in popup').to.not.be.null;
      const transactionId = match[1];
      cy.log(`Transaction ID: ${transactionId}`);

      cy.get(this.locators.allocation).click({ force: true });
      cy.get(this.locators.ClickOnABAL).click({ force: true });
      cy.contains('Agency Allocation Status').scrollIntoView().click({ force: true });

      cy.get('#transactionid').should('be.visible').type(transactionId);
      cy.get(this.locators.clickonPUSSearch).click({ force: true });

      // Retrying assertion instead of invoke('text')
      cy.get('tbody > :nth-child(1) > :nth-child(4)', { timeout: 30000 })
        .should('contain.text', 'Failed');
    });
}
  uploadAgencyAllocationBatchAccountNo() {
    const filePath = 'Cypress/downloads/AllocationToOwner.xlsx'
    cy.wait(2000)
    cy.get(this.locators.allocation).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.UploadAgencyAllocationBatch).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.Allocation_Radio_Allocation_Owner).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get('#fileUploadConfirmation').click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.closeConfirm).click({force: true});
    // cy.wait(2000);
    cy.get(this.locators.ClickOnOK).click({force:true});

  }

  ClickonUCABDownloadAccWithChangeFilterValue() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.collectorallocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.pg_select).select('Consumer Loan');
    cy.wait(2000);
    cy.get(this.locators.product_select).select('Unsecured');
    cy.wait(2000);
    cy.get(this.locators.subproduct_select).select('Personal Loan');
    cy.wait(2000);
    cy.get(this.locators.UAABbucket).select('1');
    cy.wait(2000);
    cy.get(this.locators.UAABCountry).select('All');
    cy.wait(2000);
    cy.get(this.locators.UAABRegion).select('All');
    cy.wait(2000);
    cy.get(this.locators.UAABState).select('All');
    cy.wait(2000);
    cy.get(this.locators.UAABCity).select('All');
    cy.wait(2000);
    cy.get(this.locators.UAABbranch).select('All');
    cy.wait(2000);
    cy.get(this.locators.DownloadAccUCA).click({ force: true });
    cy.wait(2000);
    //cy.get(this.locators.UAABbucket).select('4: 2');
    //cy.wait(2000);
    //cy.get(this.locators.DownloadAccUCA).click({ force: true });


  }



  ClickonPAChangedFilterValueAllocateBtn() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);
    

     cy.get(this.locators.pg_select_SAF).click({force:true});
cy.wait(500);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    // Click option i
    cy.get('.ng-dropdown-panel .ng-option')
      .eq(i)
      .click({ force: true });

    cy.wait(400);

    // Re-open dropdown for next option
    cy.get(this.locators.pg_select_SAF).click({ force: true });
    cy.wait(300);
  }

});


     cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.BomBu).click({force:true});
    cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    cy.get('.ng-dropdown-panel .ng-option').eq(i).click({ force: true });

    cy.wait(1000);
    cy.get(this.locators.BomBu).click({ force: true });
    cy.wait(300);
  }

});

  cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.SAF_GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);

     cy.contains('Other Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickonCN).type('Sneha Sharma111');
    cy.wait(2000);
    cy.get(this.locators.clickonAN).type('120456789151');
    cy.wait(2000);
    cy.get(this.locators.Unallocated_Accounts).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocated_Accounts).click({force:true});
    cy.wait(2000);
    // //  cy.contains('Other Filter').scrollIntoView().click({force:true});
    // // cy.wait(2000);
    //  cy.contains('Other Filter').scrollIntoView().click({force:true});
    // cy.wait(2000);
    cy.get(this.locators.clickonCN).clear();
    cy.wait(2000);
    cy.get(this.locators.clickonCN).type('Abcf');
    cy.wait(2000);
    cy.get(this.locators.clickonAN).clear();
    cy.wait(2000);
    cy.get(this.locators.clickonAN).type('546324232657');
    cy.wait(2000);
    cy.get(this.locators.SearchOF).click({force:true});
    cy.wait(2000);
    const headers = [
    'Select',
    'Customer ID',
    'Account Number',
    'Customer Name',
    'ProductGroup',
    'Product',
    'SubProduct',
    'Bucket',
    'TOS',
    'DelString',
    'DPD',
    'TC Agent',
    'Agent',
    'Country',
    'Region',
    'State',
    'City',
    'Branch'
];

headers.forEach((header) => {
    cy.contains('th', header)
        .scrollIntoView()
        .should('be.visible');
});

  }

  ClickonUploadAgencyAllocationOwnerDownloadAcc() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnABAL).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAGBU).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Upload_Agency_Allocation_Owner).click()
    cy.wait(2000);
    cy.get(this.locators.DownloadAcc).click({ force: true });
    cy.wait(2000);
    // cy.get(this.locators.DownloadErr).then(($el) => {
    //   const text = $el.text();
    //   cy.log(text);
    //  })
  }

  ClickonUAAOvalidationCheck() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UplAllowner).click({force:true});
    cy.wait(2000);
   cy.contains('Allocation Owner Bulk Upload Customer Level').scrollIntoView().click({force:true});
    cy.wait(2000);
    //cy.get(this.locators.UAAOAllocationOwner).click()
    cy.wait(2000);
    cy.get(this.locators.UAAOUpload).should('exist').attachFile('AllocationToOwner.docx');
    cy.wait(2000);
    cy.get(".ngx-toastr").then(($el) => {
     const text = $el.text();
    cy.log(text);
    })

  }
  ClickonUAAOvalidationCheck_46() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UplAllowner).click({force:true});
    cy.wait(2000);
    
    cy.contains('Allocation Owner Bulk Upload Account Level').scrollIntoView().click()
    cy.wait(2000);
    //cy.get(this.locators.UAAOAllocationOwner).click()
    cy.wait(2000);
    cy.get(this.locators.UAAOUpload).should('exist').attachFile('AllocationToOwner.docx');
    cy.wait(2000);
    cy.get(".ngx-toastr").then(($el) => {
     const text = $el.text();
    cy.log(text);
    })

  }
  ClickonUAAOvalidationCheck_47() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UplAllowner).click({force:true});
    cy.wait(2000);
    cy.contains("Allocation Owner Bulk Upload Account Level").scrollIntoView().click()
    cy.wait(2000);
    cy.get(this.locators.UAAOAllocationOwner).click()
    cy.wait(2000);
   cy.get("button[type='submit']").click({force:true});
    cy.wait(2000);
    cy.get(".ngx-toastr").then(($el) => {
    const text = $el.text();
    cy.log(text);
    })

  }
  ClickonUAAOvalidationCheck_48() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.UplAllowner).click({force:true});
    cy.wait(2000);
    
    cy.contains("Allocation Owner Bulk Upload Account Level").click({force:true});
    cy.wait(2000);
    cy.contains('Allocation Owner Bulk Upload Account Level').scrollIntoView().should('be.visible');

  }

  ClickonUAAOvalidationCheck_49() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Uploadallstatus).click({force:true});
    cy.wait(2000);
    cy.get('#search').click({force :true});
    cy.wait(2000);
    cy.contains("Enter at least one filter value").should("be.visible");
    cy.wait(2000);

  }
  ClickonUAAOvalidationCheck_50() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Uploadallstatus).click({force:true});
    cy.wait(2000);
    cy.get('#Transactionid').type("@#$");
    cy.wait(2000);
    cy.get('#search').click({force:true});
    cy.wait(2000);
    cy.contains("Invalid request payload.").should("be.visible");
    cy.wait(2000);

  }

  ClickonUAAOvalidationCheck_51() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Uploadallstatus).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.statusfailed).select("Failed");
    cy.wait(2000);
     cy.get('#search').click({force:true});
     cy.wait(2000);
   

  }

  ClickonUAAOvalidationCheck_52() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get('#nav-item-2-allocation-owner-bulk-upload').click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Uploadallstatus).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.fillfilename).type('Mumbai');
    cy.wait(2000);
    cy.get("#FileuploadDate").click({force:true});
    cy.wait(2000);
   cy.get('.today-date').click({force:true});
    cy.wait(2000);
     cy.get('#search').click({force:true});
     cy.wait(2000);
   

  }

  ClickonUAAOwnerChangedFilterValue() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click( {force: true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    //cy.get(this.locators.Upload_Agency_Allocation_Owner).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.pg_select).select('Consumer Loan');
    cy.wait(2000);
    cy.get('#product').select('Unsecured');
    cy.wait(2000);
    cy.get('#subproduct').select('Personal Loan');
    cy.wait(2000);
    // cy.get(this.locators.UAABbucket).select('1');
    // cy.wait(2000);
    // cy.get(this.locators.UAABCountry).select('All');
    // cy.wait(2000);
    // cy.get(this.locators.UAABRegion).select('All');
    // cy.wait(2000);
    // cy.get(this.locators.UAABState).select('All');
    // cy.wait(2000);
    // cy.get(this.locators.UAABCity).select('All');
    // cy.wait(2000);
    // cy.get(this.locators.UAABbranch).select('All');
    // cy.wait(2000);
    // cy.get(this.locators.DownloadAcc).click({ force: true });
    // cy.wait(2000);
    //cy.get(this.locators.UAABbucket).select('4: 2');
    //cy.wait(2000);
    //cy.get(this.locators.DownloadAcc).click({ force: true });

  }

  downloadAgencyAllocationOwner() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    // cy.get('.allocation > :nth-child(2) > :nth-child(1) > a.ng-star-inserted').click({force:true});
    // cy.wait(2000);
    cy.contains('Allocation Owner Bulk Upload').scrollIntoView().click({force:true});
    //cy.get(this.locators.Upload_Agency_Allocation_Owner).click().click({force:true});
    cy.wait(2000);
    cy.contains('Allocation Owner Bulk Upload Account Level').scrollIntoView().click({force:true})
    cy.wait(2000);
    cy.get('#downloadTemplate3').click({force:true});
    cy.wait(2000);
  }

  uploadAgencyAllocationOwnerAccountNo() {
    const filePath = 'Cypress/downloads/AllocationToOwner_Accountlevel.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.Upload_Agency_Allocation_Owner).click( {force: true});
    // cy.wait(2000);
    // cy.get("#Allocationtype").click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    // cy.wait(2000);
   // cy.get(this.locators.closeConfirm).click({force:true});

  }

  ClickonUAAOUploadCheck() {
    const filePath = 'Cypress/downloads/AllocationToOwner.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get('.allocation > :nth-child(2) > :nth-child(2) > a.ng-star-inserted').click({force:true});
    cy.wait(2000);
    cy.get('.allocation > :nth-child(2) > :nth-child(1) > .sub-nav-list > :nth-child(2) > a').click( {force: true});
    cy.get('.form-control').click({force:true});
    //cy.get(this.locators.Upload_Agency_Allocation_Owner).click().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get(this.locators.UAAOUploadErr).then(($el) => {
      const text = $el.text();
      cy.log(text);
    })

  }

  Clickonallocation103() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.loanaccount).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.consumername).type('a', {force: true});
    cy.wait(2000);
    cy.get(this.locators.clickonsearch).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.Product).then(($el) => {
      const text = $el.text();
      cy.log(text);
    })
  }

  Clickonallocation124() {
   
      cy.get(this.locators.allocation).click({force:true});
      cy.wait(2000);
      cy.get(this.locators.AllocFilter).click({force:true});
      cy.wait(400);
      cy.get(this.locators.clickagntfiltr).click().click({force:true});
      cy.wait(2000);

       cy.get(this.locators.pg_select_SAF).click({force:true});
cy.wait(500);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    // Click option i
    cy.get('.ng-dropdown-panel .ng-option')
      .eq(i)
      .click({ force: true });

    cy.wait(400);

    // Re-open dropdown for next option
    cy.get(this.locators.pg_select_SAF).click({ force: true });
    cy.wait(300);
  }

});


     cy.contains('Bucket Filter').scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.BomBu).click({force:true});
    cy.wait(2000);

cy.get('.ng-dropdown-panel .ng-option').then($options => {

  const total = $options.length;

  for (let i = 0; i < total; i++) {

    cy.get('.ng-dropdown-panel .ng-option').eq(i).click({ force: true });

    cy.wait(1000);
    cy.get(this.locators.BomBu).click({ force: true });
    cy.wait(300);
  }

});

  cy.contains('Geography Filter').scrollIntoView().click({force:true});
    cy.wait(2000);

     cy.get(this.locators.SAF_GF_country).click({force:true});
    cy.wait(2000);
     cy.get('.ng-dropdown-panel .ng-option').contains('India').click({force:true});
    cy.wait(2000);

      cy.get('#Allocated').click({force:true});
      cy.wait(2000);
      cy.get('#searchAccount').click({force:true});
      cy.wait(10000);
     cy.get(':nth-child(1) > :nth-child(1) > .form-control-group > .form-check-group > label > enc-grid-select > .form-check-input').click({force:true});
      cy.wait(2000);
      cy.get('#TcagentName').type("A");
      cy.wait(2000);
      cy.get('.ng-option').then($items => {
  const count = $items.length;
  const randomIndex = Math.floor(Math.random() * count);

  cy.wrap($items[randomIndex]).click({ force: true });
});
      cy.get('#Agentname').type("A");
      cy.wait(2000);
      cy.get('.ng-option').then($items => {
  const count = $items.length;
  const randomIndex = Math.floor(Math.random() * count);

  cy.wrap($items[randomIndex]).click({ force: true });
});
      cy.wait(2000);
      cy.get('#AllocationExpireDate2').type("01/05/2025");
      cy.wait(2000);
      cy.get('#cancelhiperLink').click({force:true});
    }

 


  downloadAgencyAllocationOwnerFile() {
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Upload_Agency_Allocation_Owner).click().click({force:true});
    cy.wait(2000);
    // cy.get(this.locators.PrimaryAllocationTmplt).select('Allocation Template For Allocation Owner');
    cy.get('.col-md-12 > .btn').click({force:true});
    cy.wait(2000);
  }

  Allocation_755(){

    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickAABF).click({force:true});
    cy.wait(2000);



  }

  uploadAgencyAllocationOwnerWrongAccountNo() {
    const filePath = 'Cypress/downloads/AllocationToOwner.xlsx'
    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Upload_Agency_Allocation_Owner).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.Allocation_Radio_Allocation_Owner).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.uploadfile).selectFile(filePath, { force: true });
    cy.wait(2000);
    cy.get(this.locators.OkConfirm).click({force: true});
    cy.contains('File Uploaded Successfully', { timeout: 7000 }).invoke('text').then((popupText) => {
      cy.log(`Popup text: ${popupText}`);
      const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
      if (transactionIdMatch) {
        const transactionId = transactionIdMatch[1];
        cy.log(`Transaction ID: ${transactionId}`);
        cy.wait(2000);
        Cypress.env('transactionID', transactionId);
        cy.wait(2000);
        cy.get(this.locators.allocation).click({force:true});
        cy.wait(2000);
        cy.get(this.locators.PrimaryUnAllocationStatus).click().click({force:true});
        cy.wait(5000);
        const transactionID = Cypress.env('transactionID', transactionId);
        cy.get(this.locators.UnAllocation_TransactionID).type(transactionID);
        cy.wait(2000);
        cy.get(this.locators.clickonPUSSearch).click({ force: true });
        cy.wait(2000);
        // cy.get('.ng-star-inserted > :nth-child(3)').invoke('text').then((text) => {
        //   cy.log(`Extracted Text: ${text}`);
        //   expect(text.trim()).to.equal('Failed');
        // });
      }
    });
  }

  AllocationFilter_672(){

    cy.get(this.locators.allocation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.AllocFilter).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.clickagntfiltr).click({force:true});
    cy.wait(2000);

    cy.get(this.locators.pg_select_SAF).click({force:true});
    cy.wait(2000);
    cy.get('.ng-dropdown-panel .ng-option').contains('Consumer Loan').click({force:true});
    cy.wait(2000);
  cy.get(this.locators.product_select_SAF).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Unsecured').click({force:true});
    cy.wait(2000);
     cy.get(this.locators.subproduct_select_SAF).click({force:true});
    cy.wait(2000);
      cy.get('.ng-dropdown-panel .ng-option').contains('Personal Loan').click({force:true});
    cy.wait(2000);


  }

}

export default AllocationPage;