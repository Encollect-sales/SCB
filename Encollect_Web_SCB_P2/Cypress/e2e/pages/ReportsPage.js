import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
require ('@4tw/cypress-drag-drop')

class ReportsPage {
  constructor(locators) {
    this.locators = locators;
  }

  ReportsModule(){
    cy.wait(1000);
    cy.get(this.locators.clickonreports).click();
  }

  PaymentReport302(){
    cy.wait(5000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
    cy.get(this.locators.receiptFrom).type('01/12/2023');
    cy.wait(1000);
    cy.get(this.locators.receiptTo).type("21/02/2025");
    cy.wait(2000);
    //cy.get(this.locators.generateReport).click({force:true});
  }

  PaymentReport303(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
    cy.get(this.locators.receiptFrom).type('01/12/2023');
    cy.wait(1000);
    cy.get(this.locators.receiptTo).type("21/02/2025");
    cy.wait(2000);
    // cy.get(this.locators.generateReport).click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.downloadreport).click();

  }

  PaymentReport342(){
    cy.wait(1000);
    cy.get(this.locators.performancesreport).click();
    cy.wait(1000);
    cy.get(this.locators.receiptFrom).type('01/12/2023',{force:true});
    cy.wait(1000);
    cy.get(this.locators.receiptTo).type("21/02/2025");
    cy.wait(2000);
    // cy.get(this.locators.generateReport).click({force:true});
    // cy.wait(2000);
    // cy.get(this.locators.downloadreport).click();


  }

 PaymentReport304() {
  cy.wait(1000);

  cy.get(this.locators.paymentreport)
    .should('be.visible')
    .click();

  cy.wait(1000);

  // Select a random Product Group
 // Open Product Group(s) dropdown
cy.contains('label', /ProductGroup\(s\)/)
  .parent()
  .find('input[role="combobox"]')
  .click({ force: true });

// Verify dropdown is expanded
cy.contains('label', /ProductGroup\(s\)/)
  .parent()
  .find('input[role="combobox"]')
  .should('have.attr', 'aria-expanded', 'true');

// Select a random available option
cy.get('input[role="combobox"]')
  .first()
  .should('be.visible');

cy.get('[role="option"]')
  .should('have.length.greaterThan', 0)
  .then(($options) => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options[randomIndex]).click({ force: true });
  });



  cy.get('span.ng-option-label')
    .should('have.length.greaterThan', 0)
    .then(($options) => {
      const randomIndex = Math.floor(Math.random() * $options.length);
      cy.wrap($options[randomIndex]).click({ force: true });
    });
}

  PaymentReport305(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
   // Open Product Group(s) dropdown
cy.contains('label', 'ProductGroup(s)')
  .parent()
  .find('input[role="combobox"]')
  .click({ force: true });

// Verify the dropdown is open
cy.contains('label', 'ProductGroup(s)')
  .parent()
  .find('input[role="combobox"]')
  .should('have.attr', 'aria-expanded', 'true');

// Select a random available option
cy.get('.ng-dropdown-panel .ng-option')
  .should('have.length.greaterThan', 0)
  .then(($options) => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options.eq(randomIndex)).click({ force: true });
  });

    cy.contains("Product(s)").parent().find("ng-select .ng-select-container").click({ force: true });
    cy.get("span.ng-option-label").then($options => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options[randomIndex]).click({ force: true });
});
   
    cy.contains('.ng-placeholder', 'Select SubProduct(s)')
  .should('be.visible')
  .parent()
  .parent()
  .click({ force: true });

cy.get('.ng-dropdown-panel .ng-option')
  .should('have.length.greaterThan', 0)
  .then(($options) => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options.eq(randomIndex)).click({ force: true });
  });


  }

  PaymentReport306(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
    cy.contains("Bucket(s)").parent().find("ng-select .ng-select-container").click({ force: true });
    cy.get("span.ng-option-label").then($options => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options[randomIndex]).click({ force: true });
});


  }

  PaymentReport307(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
    cy.contains("Branch(s)").parent().find("ng-select .ng-select-container").click({ force: true });
    // Open Branch(s) dropdown
cy.contains('label', 'Branch(s)')
  .parent()
  .find('input[role="combobox"]')
  .click({ force: true });

cy.get('.ng-dropdown-panel')
  .should('be.visible')
  .then(($panel) => {
    const options = $panel.find('.ng-option');

    if (options.length > 0) {
      const randomIndex = Math.floor(Math.random() * options.length);
      cy.wrap(options.eq(randomIndex)).click({ force: true });
      cy.log('Branch selected successfully');
    } else {
      cy.log('No Branch options available');
      cy.wrap($panel).should('contain.text', 'No items found');
    }
  });


  }

  PaymentReport309(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
    cy.contains("User Branch(s)").parent().find("ng-select .ng-select-container").click({ force: true });
    cy.get("span.ng-option-label").then($options => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options[randomIndex]).click({ force: true });
});
   


  }

  PaymentReport308(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.contains("Bucket(s)").parent().find("ng-select .ng-select-container").click({ force: true });
    cy.get("span.ng-option-label").then($options => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options[randomIndex]).click({ force: true });
});
    

  }

  PaymentReport310(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
    // Open Product Group(s) dropdown
cy.contains('.ng-placeholder', 'Select ProductGroup(s)')
  .should('be.visible')
  .click({ force: true });

// Select a random available option
cy.get('.ng-dropdown-panel .ng-option')
  .should('have.length.greaterThan', 0)
  .then(($options) => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options.eq(randomIndex)).click({ force: true });
  });
    cy.wait(1000);
    cy.contains("Product(s)").parent().find("ng-select .ng-select-container").click({ force: true });
    cy.get("span.ng-option-label").then($options => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options[randomIndex]).click({ force: true });
});
   cy.wait(1000);
   // Open Branch(s) dropdown
cy.contains('label', 'Branch(s)')
  .parent()
  .find('ng-select')
  .click({ force: true });

cy.wait(500);

// Check whether branch options are available
cy.get('body').then(($body) => {
  const $options = $body.find(
    '.ng-dropdown-panel .ng-option:not(.ng-option-disabled)'
  );

  if ($options.length > 0) {
    const randomIndex = Math.floor(Math.random() * $options.length);

    cy.wrap($options.eq(randomIndex)).click({ force: true });
    cy.log('Branch selected successfully');
  } else {
    cy.log('No Branch options available');
    cy.get('body').click(5, 5);
  }
});

    cy.wait(1000);
    // Open Branch(s) dropdown
cy.contains('label', 'Branch(s)')
  .parent()
  .find('ng-select')
  .click({ force: true });

cy.wait(500);

// Select a random branch only when options exist
cy.get('body').then(($body) => {
  const options = $body.find(
    '.ng-dropdown-panel .ng-option:not(.ng-option-disabled)'
  );

  if (options.length > 0) {
    const randomIndex = Math.floor(Math.random() * options.length);

    cy.wrap(options.eq(randomIndex)).click({ force: true });
    cy.log('Branch selected successfully');
  } else {
    cy.log('No Branch options available for the selected filters');
    cy.get('body').click(5, 5);
  }
});
   // Verify Receipt From Date label
cy.contains('label.form-label', 'Receipt From Date')
  .scrollIntoView()
  .should('exist');

// Verify Receipt To Date label
cy.contains('label.form-label', 'Receipt To Date')
  .scrollIntoView()
  .should('exist');

  }

  PaymentReport311(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
    cy.get(this.locators.receiptFrom).type('01/12/2023',{force:true});
    cy.wait(1000);
    cy.get(this.locators.receiptTo).type("21/02/2025");
    cy.wait(2000);
    cy.contains("User Branch(s)").parent().find("ng-select .ng-select-container").click({ force: true });
    cy.get("span.ng-option-label").then($options => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options[randomIndex]).click({ force: true });
});

    cy.wait(1000);
    // cy.get(this.locators.generateReport).click({force:true});
    // cy.wait(1000);
    // cy.scrollTo('bottom');
  }

  PaymentReport312(){
    cy.wait(1000);
    cy.get(this.locators.paymentreport).click();
    cy.wait(1000);
    cy.get("#agencyUserRadio").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.receiptFrom).type('01/11/2025',{force:true});
    cy.wait(1000);
    cy.get(this.locators.receiptTo).type("21/12/2025");
    cy.wait(2000);
    cy.contains('Agency(s)').parent().find("ng-select[placeholder='Select Agency(s)'] .ng-select-container").click({ force: true });
     cy.get("span.ng-option-label").then($options => {
    const randomIndex = Math.floor(Math.random() * $options.length);
    cy.wrap($options[randomIndex]).click({ force: true });
});
    cy.wait(1000);
    //cy.get('#ngb-typeahead-1-0').click();
    //cy.wait(1000);
    // cy.get(this.locators.generateReport).click({force:true});
    // cy.get(1000)
    // cy.scrollTo('bottom');
  }
  PaymentReport313(){
    cy.get(this.locators.clickonAccountDashboardReport).first().click({ force: true });
    cy.wait(400);
   // Open the Payments sidebar menu
cy.contains('span, a, div', 'Payments')
  .filter(':visible')
  .first()
  .click({ force: true });

cy.wait(500);

// Click Payments Report after expanding the menu
cy.get('#nav-item-2-payment-report')
  .should('exist')
  .click({ force: true });
    cy.wait(400);
cy.contains('label', 'ProductGroup(s)')
  .parent()
  .find('ng-select')
  .should('be.visible')
  .click({ force: true });

cy.contains('label', 'ProductGroup(s)')
  .parent()
  .find('ng-select')
  .should('be.visible')
  .click({ force: true });

cy.get('ng-select')
  .should('have.length.greaterThan', 0);    cy.wait(400);
    cy.get(':nth-child(1) > :nth-child(2) > label').should("be.visible");
    cy.wait(400);



    cy.wait(400);
cy.contains('label', 'Country(s)')
  .should('be.visible')
  .parent()
  .find('ng-select')
  .should('exist')
  .click({ force: true });

cy.wait(500);
    cy.contains('label', 'Region(s)')
  .should('be.visible')
  .parent()
  .find('ng-select')
  .should('exist')
  .click({ force: true });

cy.wait(500);
    cy.get(this.locators.StateSelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.CitySelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.CitySelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.BranchSelect).type("aa");
    cy.wait(400);
    //cy.get(':nth-child(3) > .form-group > :nth-child(1)').select("Trade Centre");
    //cy.wait(400);
    cy.get(this.locators.BOMBucketslect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.Agencyslect).type("a",{force: true}).should("be.visible");
    cy.wait(400);
    //cy.get('#ngb-typeahead-1-0').select("Arun");
    cy.wait(400);
    cy.get(this.locators.AllocationOwnerName).type("a").should("be.visible");
    cy.wait(400);
    //cy.get('#ngb-typeahead-1-0').select("Admin-ADMIN Two");
    // cy.wait(400);
    // cy.get(':nth-child(3) > .form-group > :nth-child(1)').click({force: true});
    // cy.wait(400);


  }
  PaymentReport314(){
    cy.get(this.locators.clickonAccountDashboardReport).click();
    cy.wait(400);
   // Open the Payments sidebar menu
cy.contains('span, a, div', 'Payments')
  .filter(':visible')
  .first()
  .click({ force: true });

cy.wait(500);

// Click Payments Report after expanding the menu
cy.get('#nav-item-2-payment-report')
  .should('exist')
  .click({ force: true });
    cy.wait(400);
    cy.get(this.locators.ProductGrpoupselect).select("All", {force: true} ).should("be.visible");
    cy.wait(400);
    cy.get(':nth-child(1) > :nth-child(2) > label').should("be.visible");
    cy.wait(400);
    cy.get(this.locators.ProductSelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(':nth-child(3) > label').should("be.visible");
    cy.wait(400);
    cy.get(this.locators.CountrySelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.RegionSelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.StateSelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.CitySelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.CitySelect).select("All").should("be.visible");
    cy.wait(400);
    cy.get(this.locators.BranchSelect).type("a");
    cy.wait(400);
    //cy.get(':nth-child(3) > .form-group > :nth-child(1)').select("Trade Centre");
    //cy.wait(400);
    cy.get(this.locators.BOMBucketslect).select("All").should("be.visible");
    cy.wait(400);
    // cy.get(this.locators.Agencyslect).type("a",{force: true}).should("be.visible");
    // cy.wait(400);
    // cy.get('#ngb-typeahead-1-0').select("Arun");
    // cy.wait(400);
    // cy.get(this.locators.AllocationOwnerName).type("Admin").should("be.visible");
    // cy.wait(400);
    // cy.get("div[class='ng-star-inserted']").click();
    // cy.wait(400);
    // cy.get(':nth-child(3) > .form-group > :nth-child(1)').click();
    // cy.wait(400);

    


}
}
export default ReportsPage;
