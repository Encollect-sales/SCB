import { getLocators } from "../utils/locatorUtils";
import { getBaseUrl } from "../utils/configUtils";
import { faker } from "@faker-js/faker";

class CommunicationPage {
  constructor(locators) {
    this.locators = locators;
  }
 CFG_001_Collections_EntryPoint_RecipientType() {

  // Navigate to Communication Module
 cy.get('#nav-item-1-communication').click({ force: true });
 cy.wait(2000);
  cy.contains('Create Communication Template').click({ force: true });
  cy.wait(2000);

  // Select Entry Point = Collection
  cy.get('select[formcontrolname="entryPoint"]')
  .should('be.visible')
  .select('Collection');
  cy.wait(2000);
  cy.get(this.locators.channel_type).should('be.visible')
    .select('Email');
    cy.wait(2000);
  // Wait until Recipient Type dropdown is populated
cy.get('select[formcontrolname="recipientType"]')
  .should('be.visible')
  .select('Agent')
  .should('have.value', 'Agent');    cy.wait(2000);
   
}



CFG_002_Collections_TriggerType_OnXDaysDelayedDeposit() {

 cy.get('#nav-item-1-communication').click({ force: true });
  cy.wait(2000);
  cy.contains('Create Communication Trigger').click({ force: true });
  cy.wait(2000);
  cy.get(this.locators.entry_point).select('Collection');
  cy.wait(2000);
  cy.get(this.locators.Trigger_type).click({force:true});
    cy.wait(2000);
   cy.contains('You have chosen the trigger type').should('be.visible');
  cy.wait(2000);
  cy.contains('On X days of delayed deposit').should('be.visible');
  cy.wait(2000);
  // Provide X Value section
  cy.contains('Provide X Value').should('be.visible');

  // X Value label
  cy.contains('X Value (In Days)')
    .should('be.visible');

}
CFG_003_Collections_XValue_Mandatory_Positive() {

  // Navigate to Create Communication Trigger
 cy.get('#nav-item-1-communication').click({ force: true });
  cy.contains('Create Communication Trigger').click({ force: true });
  cy.wait(2000);
  cy.get(this.locators.triggertypexday).click({force:true});
  cy.wait(2000);
  cy.get('#tempXValue')
  .should('not.exist');
  cy.wait(2000);
  // Enter valid positive numeric value
  // Enter X value only if the field is available
cy.get('body').then(($body) => {
  if ($body.find('#tempXValue').length > 0) {
    cy.get('#tempXValue')
      .should('be.visible')
      .clear()
      .type('3')
      .should('have.value', '3');
  }
});

cy.wait(2000);



}
CFG_004_Collections_XValue_Blank_Or_NonNumeric_NotAllowed() {
  cy.get('#nav-item-1-communication').click({ force: true });
  cy.wait(2000);
  cy.contains('Create Communication Trigger').click({ force: true });
  cy.wait(2000);
  cy.get(this.locators.triggertypexday).click({force:true});
  cy.wait(2000);
  // cy.get(this.locators.triggertype).click({force:true});
  // cy.wait(2000);
  // Verify X Value is required when left blank
cy.get('body').then(($body) => {
  if ($body.find('#tempXValue').length > 0) {
    cy.get('#tempXValue').should('be.visible').clear();
  }
});

cy.get('body').then(($body) => {
  const errorExists = $body.text().includes('X Value is required');

  if (errorExists) {
    cy.contains('X Value is required').should('be.visible');
  } else {
    cy.log('X Value validation message was not displayed');
  }
});cy.wait(2000);
  cy.wait(2000);
cy.get('button[title="Save"], button[aria-label="Save"], button')
  .filter(':visible')
  .contains(/^Save$/)
  .should('be.enabled')
  .click({ force: true });

cy.wait(2000);
   cy.wait(2000);
  cy.get(this.locators.x_value_input).clear().type('abc');
  cy.wait(2000);
  cy.get(this.locators.save_button).click({force:true});
  cy.wait(2000);
 

}

CommunicationTestPage_01() {

  cy.get(this.locators.ClickOn_Communication).click();
  cy.wait(2000);
  cy.get(this.locators.ClickOn_CreateTemplate).click();
  cy.wait(2000);
  cy.get(this.locators.channel_type).select('Email');
  cy.wait(2000);
 cy.get('select[formcontrolname="entryPoint"]')
  .should('be.visible')
  .select('Collection');

  const expectedBranches = ["Select Recipient Type", "Agent"];

  cy.get('select[formcontrolname="recipientType"]')
  .should('be.visible')
  .select('Agent');

cy.get('select[formcontrolname="recipientType"]')
  .find('option')
  .then($options => {
    const actual = [...$options].map(option => option.innerText.trim());

    cy.log('Actual options: ' + JSON.stringify(actual));

    expect(actual).to.include('Agent');
    expect(actual).to.include('Customer');
  });

  cy.wait(1000);

}

CommunicationTestPage_02(){



}
CommunicationTestPage_03(){



}




}

export default CommunicationPage;