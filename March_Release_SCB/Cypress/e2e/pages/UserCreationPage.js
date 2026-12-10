import { getLocators } from "../utils/locatorUtils";
import { getBaseUrl } from "../utils/configUtils";
const path = require("path");

class UserCreationPage {
  constructor(locators) {
    this.locators = locators;
  }

  UserCreationAgentTemplate_download() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(2000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(2000);
   cy.contains("User Creation Upload").should("exist").click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDownloadAgentRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDownloadTempBtn).click({force:true});
    cy.wait(3000);
  }

  UserCreationAgentTemplate_upload() {
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadAgentRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get('input[type="file"]').attachFile("AgentTemplate.xlsx");
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOkay).click({force:true});
    cy.wait(4000);

    //##################################################

    cy.contains("File Uploaded Successfully", { timeout: 10000 })
      .invoke("text")
      .then((popupText) => {
        cy.log(`Popup text: ${popupText}`);
        const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
        if (transactionIdMatch) {
          const transactionId = transactionIdMatch[1];
          cy.log(`Transaction ID: ${transactionId}`);
          cy.wait(1000);
          Cypress.env("transactionID", transactionId);
          cy.wait(1000);
        }
      });

    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(3000);
    cy.then(() => {
      const transactionId = Cypress.env("transactionID");
      cy.get(":nth-child(4) > .form-control").type(transactionId.toString()); // Convert to string if needed
    });

    //###########################################################

    cy.wait(2000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get('tbody > tr > :nth-child(3)').contains('Failed').should('be.visible');
    cy.wait(2000);
    cy.get("tr > :nth-child(4) > a").click({force:true});
    cy.wait(3000);
  }

  UserCreationAgentTemplate_upload_01() {
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadAgentRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get('input[type="file"]').attachFile("AgentTemplate.xlsx");
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOkay).click({force:true});
    cy.wait(4000);

    //##################################################

    cy.contains("File Uploaded Successfully", { timeout: 10000 })
      .invoke("text")
      .then((popupText) => {
        cy.log(`Popup text: ${popupText}`);
        const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
        if (transactionIdMatch) {
          const transactionId = transactionIdMatch[1];
          cy.log(`Transaction ID: ${transactionId}`);
          cy.wait(1000);
          Cypress.env("transactionID", transactionId);
          cy.wait(1000);
        }
      });

    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(3000);
    cy.then(() => {
      const transactionId = Cypress.env("transactionID");
      cy.get(":nth-child(4) > .form-control").type(transactionId.toString()); // Convert to string if needed
    });

    //###########################################################

    cy.wait(3000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
  cy.get('tbody > tr > :nth-child(3)').contains('Processed').should('be.visible');
    cy.wait(2000);
    cy.get("tr > :nth-child(4) > a").click({force:true});
    cy.wait(3000);
  }

  UserCreationAgencyTemplate_download() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(2000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(2000);
   cy.contains("User Creation Upload").should("exist").click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDownloadAgencyRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDownloadTempBtn).click({force:true});
    cy.wait(3000);
  }

  UserCreationAgencyTemplate_upload() {
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadAgencyRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get('input[type="file"]').attachFile("AgencyTemplate.xlsx");
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOkay).click({force:true});
    cy.wait(4000);

    //##################################################

    cy.contains("File Uploaded Successfully", { timeout: 10000 })
      .invoke("text")
      .then((popupText) => {
        cy.log(`Popup text: ${popupText}`);
        const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
        if (transactionIdMatch) {
          const transactionId = transactionIdMatch[1];
          cy.log(`Transaction ID: ${transactionId}`);
          cy.wait(1000);
          Cypress.env("transactionID", transactionId);
          cy.wait(1000);
        }
      });

    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(3000);
    cy.then(() => {
      const transactionId = Cypress.env("transactionID");
      cy.get(":nth-child(4) > .form-control").type(transactionId.toString()); // Convert to string if needed
    });

    //###########################################################

    cy.wait(3000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get('tbody > tr > :nth-child(3)').contains('Failed').should('be.visible');
    cy.wait(2000);
    cy.get("tr > :nth-child(4) > a").click({force:true});
    cy.wait(3000);
  }

  UserCreationAgencyTemplate_upload_01(){

       cy.wait(2000);
    cy.get(this.locators.ClickOnUploadAgencyRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get('input[type="file"]').attachFile("AgencyTemplate.xlsx");
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOkay).click({force:true});
    cy.wait(4000);

    //##################################################

    cy.contains("File Uploaded Successfully", { timeout: 10000 })
      .invoke("text")
      .then((popupText) => {
        cy.log(`Popup text: ${popupText}`);
        const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
        if (transactionIdMatch) {
          const transactionId = transactionIdMatch[1];
          cy.log(`Transaction ID: ${transactionId}`);
          cy.wait(1000);
          Cypress.env("transactionID", transactionId);
          cy.wait(1000);
        }
      });

    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(3000);
    cy.then(() => {
      const transactionId = Cypress.env("transactionID");
      cy.get(":nth-child(4) > .form-control").type(transactionId.toString()); // Convert to string if needed
    });

    //###########################################################

    cy.wait(2000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get('tbody > tr > :nth-child(3)').contains('Processed').should('be.visible');
    cy.wait(2000);
    cy.get("tr > :nth-child(4) > a").click({force:true});
    cy.wait(3000);


  }



  UserCreationStaffTemplate_download() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(2000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(2000);
   cy.contains("User Creation Upload").should("exist").click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDownloadStaffRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDownloadTempBtn).click({force:true});
    cy.wait(3000);
  }

  UserCreationStaffTemplate_upload() {
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadStaffRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get('input[type="file"]').attachFile("StaffTemplate.xlsx");
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOkay).click({force:true});
    cy.wait(4000);

    //##################################################

    cy.contains("File Uploaded Successfully", { timeout: 10000 })
      .invoke("text")
      .then((popupText) => {
        cy.log(`Popup text: ${popupText}`);
        const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
        if (transactionIdMatch) {
          const transactionId = transactionIdMatch[1];
          cy.log(`Transaction ID: ${transactionId}`);
          cy.wait(1000);
          Cypress.env("transactionID", transactionId);
          cy.wait(1000);
        }
      });

    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(3000);
    cy.then(() => {
      const transactionId = Cypress.env("transactionID");
      cy.get(":nth-child(4) > .form-control").type(transactionId.toString()); // Convert to string if needed
    });

    //###########################################################

    cy.wait(2000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get('tbody > tr > :nth-child(3)').contains('Failed').should('be.visible');
    cy.wait(2000);
    cy.get("tr > :nth-child(4) > a").click({force:true});
    cy.wait(3000);
  }

  UserCreationStaffTemplate_upload01() {
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadStaffRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get('input[type="file"]').attachFile("StaffTemplate.xlsx");
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnOkay).click({force:true});
    cy.wait(4000);

     //##################################################

    cy.contains("File Uploaded Successfully", { timeout: 10000 })
      .invoke("text")
      .then((popupText) => {
        cy.log(`Popup text: ${popupText}`);
        const transactionIdMatch = /Transaction ID\s*:\s*(\d+)/.exec(popupText);
        if (transactionIdMatch) {
          const transactionId = transactionIdMatch[1];
          cy.log(`Transaction ID: ${transactionId}`);
          cy.wait(1000);
          Cypress.env("transactionID", transactionId);
          cy.wait(1000);
        }
      });

    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(3000);
    cy.then(() => {
      const transactionId = Cypress.env("transactionID");
      cy.get(":nth-child(4) > .form-control").type(transactionId.toString()); // Convert to string if needed
    });

    //###########################################################

    cy.wait(2000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get('tbody > tr > :nth-child(3)').contains('Processed').should('be.visible');
    cy.wait(2000);
    cy.get("tr > :nth-child(4) > a").click({force:true});
    cy.wait(3000);
  }

  UserCreationStaffTemplate_upload02() {
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadStaffRadioBtn).click({force:true});
    cy.wait(2000);
    cy.get('input[type="file"]').attachFile("StaffTemplate.xlsx");
    cy.wait(2000);
    cy.get(this.locators.ClickOnUploadBtn).click({force:true});
    cy.wait(2000);
    cy.get("#confirm-dialog-okay").should("exist");
    cy.wait(2000);
    cy.get("#confirm-dialog-cancel").should("exist");
    cy.wait(2000);
    cy.get(this.locators.ClickOnOkay).click({force:true});
    cy.wait(4000);
  }

  UserCreationTestPage_40() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(2000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(2000);
    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(2000);
    cy.contains("File Name").should("exist");
    cy.wait(2000);
    cy.contains("File Upload Date").should("exist");
    cy.wait(2000);
    cy.contains("Status").should("exist");
    cy.wait(1000);
    cy.contains("Transaction ID").should("exist");
    cy.wait(3000);
  }

  UserCreationTestPage_41() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(1000);
    cy.get(".form-select").select("Failed");
    cy.wait(1000);
    cy.get(".form-select").select("Uploaded");
    cy.wait(1000);
    cy.get(".form-select").select("Invalid File Format");
    cy.wait(1000);
  }

  UserCreationTestPage_42() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(1000);
    cy.get(".form-select").select("Failed");
    cy.wait(1000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
    cy.contains("Download Status File").should("exist");
    cy.wait(2000);
  }

  UserCreationTestPage_43() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(1000);
    cy.get(".form-select").select("Failed");
    cy.wait(1000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get("tbody > :nth-child(1) > :nth-child(4) > a").click({force:true});
    cy.wait(3000);
  }

  UserCreationTestPage_44() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(1000);
    cy.get(".form-select").select("Failed");
    cy.wait(1000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get("tbody > :nth-child(1) > :nth-child(4) > a").click({force:true});
    cy.wait(3000);
  }

  UserCreationTestPage_45() {
   cy.contains("User Management").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("Bulk Upload").scrollIntoView().should("exist").click({force:true});
    cy.wait(1000);
    cy.contains("User Creation Upload Status").should("exist").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnStatusSearchBtn).click({ force: true });
    cy.wait(2000);
    cy.contains("Enter at least one filter value").should("exist");
    cy.wait(2000);
  }
}

export default UserCreationPage;
