import { th } from "@faker-js/faker";
import { getLocators } from "../utils/Locatorutils";
import { getBaseUrl } from "../utils/configutils";
import "cypress-file-upload";

class SettlementPage {
  constructor(locators) {
    this.locators = locators;
  }

  SettlementTestPage_01() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.contains("Current DPD").should("be.visible");
    cy.wait(1000);
    cy.contains("Total Overdue").should("be.visible");
    cy.wait(1000);
    cy.contains("Total Outstanding").should("be.visible");
    cy.wait(1000);
    cy.contains("Customer ID").should("be.visible");
    cy.wait(1000);
    cy.contains("NPA Flag").should("be.visible");
    cy.wait(1000);
    cy.contains("Flagged As Eligible").should("be.visible");
    cy.wait(1000);
  }

  SettlementTestPage_02() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.contains("Search Results").should("be.visible");
    cy.wait(2000);
  }

  SettlementTestPage_03() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.contains("Account Number").should("be.visible");
    cy.wait(1000);
    cy.contains("Customer ID").should("be.visible");
    cy.wait(1000);
    cy.contains("Flagged As Eligible").should("be.visible");
    cy.wait(1000);
    cy.contains("Current DPD").should("be.visible");
    cy.wait(1000);
    cy.contains("NPA Flag").should("be.visible");
    cy.wait(1000);
    // cy.contains("Principal Outstanding (Rs)").should("be.visible");
    // cy.wait(1000);

  }

  SettlementTestPage_04() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.get(this.locators.ClickOnAccountNumber).click({force:true});
    cy.wait(3000);
    cy.contains("Account Details").should("be.visible");
    cy.wait(3000);

  }

  SettlementTestPage_05() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.get(this.locators.ClickOnCustomerID).click({force:true});
    cy.wait(4000);
    cy.contains("Search Results").should("be.visible");
    cy.wait(2000);
  }

  SettlementTestPage_06() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.get(this.locators.ClickOnAccountNumber).click({force:true});
    cy.wait(3000);
    cy.contains("Account Details").should("be.visible");
    cy.wait(3000);

  }

  SettlementTestPage_07() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.SelectFlagedAsEligible).should('contain', 'No');
    cy.wait(5000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.get(this.locators.SelectFlagedAsEligible).select("Yes");
    cy.wait(5000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
  }

  SettlementTestPage_08() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.TypeCustomerID).type(1234);
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get('[role="alert"]').should('contain.text', 'No Results Found!');
    cy.wait(2000);
  }

  SettlementTestPage_09() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.TypeCustomerID).type(1234);
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get(this.locators.TypeCustomerID).should('have.value', '12X34');
    cy.wait(1000);
    cy.get(this.locators.SelectFlagedAsEligible).should('contain', 'No');
    cy.wait(2000);
  }

  SettlementTestPage_10() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.get(this.locators.TickBox2).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.TickBox3).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnFlagAsEligible).scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDialogYes).click({force:true});
    cy.wait(2000);
    cy.contains('[role="alert"]', 'Selected account(s) are flagged as Eligible for Settlement.').should('exist');
    cy.wait(2000);

  }

  SettlementTestPage_11() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.SelectFlagedAsEligible).select("--Select--");
    cy.wait(2000);
    cy.get(this.locators.ClickOnSearchBtn).click({ force: true });
    cy.wait(2000);
  }

  SettlementTestPage_12() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.SelectFlagedAsEligible).select("--Select--");
    cy.wait(2000);
    cy.get(this.locators.ClickOnSearchBtn).click({ force: true });
    cy.wait(2000);

   }

  SettlementTestPage_13() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.get(this.locators.TickBox2).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.TickBox3).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnFlagAsEligible).scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDialogYes).click({force:true});
    cy.wait(2000);
    cy.contains('[role="alert"]', 'Selected account(s) are flagged as Eligible for Settlement.').should('exist');
    cy.wait(2000);

  }

  SettlementTestPage_14() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.get(this.locators.TickBox2).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.TickBox3).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.ClickOnFlagAsEligible).scrollIntoView().click({force:true});
    cy.wait(2000);
    cy.get(this.locators.ClickOnDialogYes).click({force:true});
    cy.wait(2000);
    cy.contains('[role="alert"]', 'Selected account(s) are flagged as Eligible for Settlement.').should('exist');
    cy.wait(2000);

  }

  SettlementTestPage_15() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.TypeCurrentDPDFrom).type(1);
    cy.wait(1000);
    cy.get(this.locators.TypeCurrentDPDTo).type(100);
    cy.wait(1000);
    cy.get(this.locators.TypeTotalOutstandingFrom).type(10);
    cy.wait(1000);
    cy.get(this.locators.TypeTotalOutstandingTo).type(10000);
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(5000);
    cy.contains("Search Results").should("be.visible");
    cy.wait(2000);

  }

  SettlementTestPage_16() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    // cy.get(this.locators.TypeCurrentDPDFrom).type(1);
    // cy.wait(1000);
    // cy.get(this.locators.TypeCurrentDPDTo).type(100);
    // cy.wait(1000);
    cy.get(this.locators.TypeCustomerID).type('190000000501');
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(3000);
    cy.contains("Search Results").should("be.visible");
    cy.wait(2000);
  }

  SettlementTestPage_17() {

      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.TypeCurrentDPDFrom).type(1);
    cy.wait(1000);
    cy.get(this.locators.TypeCurrentDPDTo).type(100);
    cy.wait(1000);
    cy.get(this.locators.TypeCustomerID).type(180522);
    cy.wait(1000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(3000);
    cy.get('[role="alert"]').should('contain.text', 'No Results Found!');
    cy.wait(2000);
  }

  SettlementTestPage_18() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.TypeCurrentDPDFrom).type(1);
    cy.wait(1000);
    cy.get(this.locators.TypeCurrentDPDTo).type(100);
    cy.wait(1000);
     cy.contains("Find Eligible Cases").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.SelectFlagedAsEligible).select("Yes");
    cy.wait(5000);
    cy.get(this.locators.ClickOnSearchBtn).click({force:true});
    cy.wait(3000);
    cy.contains('Search Results').should('exist');
    cy.wait(2000);
  }

  SettlementTestPage_19() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.clickOnSearch).click({force:true});
    cy.wait(1000);
    cy.get('[name="itemsPerPage"]').select('50');
cy.wait(2000);
cy.get('.pagination-last > .page-link').should('exist').scrollIntoView();
cy.wait(1000);
const checkAccounts = () => {
    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
  }

  SettlementTestPage_20() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.clickOnSearch).click({force:true});
    cy.wait(1000);
  }
  SettlementTestPage_21(){
cy.contains('Settlement').scrollIntoView().click({ force: true });
cy.wait(2000);

cy.contains('Request Settlement').scrollIntoView().click({ force: true });
cy.wait(2000);

cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(1000);

cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(3000);

cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(1000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(1000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);

cy.get('.pagination-count > .form-select').then($select => {
if ($select.length) {
cy.wrap($select).select('50');
cy.wait(2000);
}
});

cy.get('.pagination-last > .page-link')
.should('exist')
.scrollIntoView()
.click({ force: true });
cy.wait(3000);

const fillSettlementForm = (principalOutstanding) => {
cy.get('[heading="Settlement Information"] > .panel > .panel-heading > .panel-title > .accordion-toggle > .btn')
.contains('Settlement Information')
.click({ force: true });

cy.wait(1000);
cy.get('#settlementRemarks').clear().type('ok');

const waiverAmount = principalOutstanding * 0.16;
const settlementAmount = principalOutstanding * 0.84;

cy.log(`Principal Outstanding: ${principalOutstanding.toFixed(2)}`);
cy.log(`Waiver Amount (16%): ${waiverAmount.toFixed(2)}`);
cy.log(`Settlement Amount (84%): ${settlementAmount.toFixed(2)}`);

cy.get('#settlementAmt')
  .clear()
  .type(settlementAmount.toFixed(2));

cy.wait(1000);

cy.get('[heading="Settlement Tranches"] > .panel > .panel-heading > .panel-title > .accordion-toggle > .btn')
  .click({ force: true });

cy.wait(1000);

cy.get('#installmentAmount-')
  .should('exist')
  .clear({ force: true })
  .type(settlementAmount.toFixed(2), { force: true });

cy.get('#installmentDate-')
  .should('exist')
  .then($input => {
    const date = new Date();
    date.setDate(date.getDate() + Math.floor(Math.random() * 30) + 1);

    const day = String(date.getDate()).padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = String(date.getFullYear()).slice(-2);
    const futureDate = `${day}-${month}-${year}`;

    cy.wrap($input)
      .clear({ force: true })
      .type(futureDate, { force: true });

    cy.log(`Installment Date: ${futureDate}`);
  });

cy.wait(1000);

cy.get('#fileInputChange-0').should('exist').click({ force: true });
cy.get('input[type="file"]')
  .first()
  .selectFile('cypress/fixtures/report.png', { force: true });

cy.wait(2000);

cy.contains('button', 'Submit')
  .should('exist')
  .click({ force: true });

cy.wait(6000);

cy.contains('Settlement request raised successfully')
  .should('exist');

cy.contains('Your Settlement Request ID is')
  .should('exist')
  .invoke('text')
  .then(text => {
    const match = text.match(/\d+/);

    if (!match) {
      throw new Error(`Settlement Request ID not found in: ${text}`);
    }

    const requestId = match[0];

    cy.wrap(requestId).as('requestId');
    cy.writeFile('cypress/fixtures/requestId.json', {
      requestId: requestId
    });

    cy.log(`Settlement Request ID: ${requestId}`);
  });

cy.wait(2000);

cy.contains('My Requests').scrollIntoView().click({ force: true });
cy.wait(3000);

cy.get(this.locators.underevaluation).click({ force: true });
cy.wait(2000);

cy.get('.pagination-count > .form-select').then($select => {
  if ($select.length) {
    cy.wrap($select).select('50');
    cy.wait(2000);
  }
});

cy.get('div.card-content.overflow-auto').scrollTo('bottom');
cy.wait(1000);

cy.get('@requestId').then(requestId => {
  cy.get('table')
    .contains('a', requestId)
    .scrollIntoView()
    .should('exist')
    .click({ force: true });
});

};

const checkAccounts = () => {
cy.get('tbody > tr')
.should('have.length.greaterThan', 0)
.then($rows => {
const totalAccounts = $rows.length;

    const tryAccount = (index = 0) => {
      if (index >= totalAccounts) {
        cy.get('.pagination-prev > .page-link').then($prev => {
          const disabled =
            $prev.is(':disabled') ||
            $prev.hasClass('disabled') ||
            $prev.attr('aria-disabled') === 'true';

          if (disabled) {
            throw new Error('No eligible account found on any page.');
          }

          cy.wrap($prev).scrollIntoView().click({ force: true });
          cy.wait(3000);
          checkAccounts();
        });
        return;
      }

      cy.get('tbody > tr').eq(index).then($row => {
        const principalText = $row.find('td:nth-child(6)').text().trim();
        const principalOutstanding = parseFloat(
          principalText.replace(/[^0-9.]/g, '')
        );

        cy.log(`Account ${index + 1}: Principal Outstanding = ${principalText}`);

        if (!Number.isFinite(principalOutstanding) || principalOutstanding <= 0) {
          tryAccount(index + 1);
          return;
        }

        cy.wrap($row)
          .find('#config-button')
          .scrollIntoView()
          .click({ force: true });

        cy.wait(3000);

        cy.get('body').then($body => {
          const bodyText = $body.text().toLowerCase();

          if (
            bodyText.includes('a settlement request for this account') &&
            bodyText.includes('has already been created')
          ) {
            cy.log('Existing settlement found. Trying next account.');
            tryAccount(index + 1);
            return;
          }

          const modal = $body.find('.modal-body:visible');
          const yesButton = modal.find('button').filter(function() {
            return Cypress.$(this).text().trim().toLowerCase() === 'yes';
          });

          if (yesButton.length > 0) {
            cy.wrap(yesButton.first()).click({ force: true });
            cy.wait(3000);
            fillSettlementForm(principalOutstanding);
            return;
          }

          const okayButton = $body.find('#confirm-dialog-okay:visible');

          if (okayButton.length > 0) {
            cy.wrap(okayButton.first()).click({ force: true });
            cy.wait(3000);
            fillSettlementForm(principalOutstanding);
            return;
          }

          cy.log('No matching confirmation popup. Trying next account.');
          tryAccount(index + 1);
        });
      });
    };

    tryAccount();
  });

};

checkAccounts();
}

  SettlementTestPage_22() {
    cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('[name="itemsPerPage"]').select('50');
cy.wait(2000);
cy.get('.pagination-last > .page-link').should('exist').scrollIntoView();
cy.wait(1000);
const checkAccounts = () => {
    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.contains('Settlement Request Information').should('exist');
    cy.wait(3000);
  }

  SettlementTestPage_23() {

     cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
  }

  SettlementTestPage_24() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.clickOnSearch).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.clickonaction).click({ force: true });
    cy.wait(1000);
    cy.get(".toast-message").contains('has already been created and is still open.')
  }

  SettlementTestPage_25() {
  cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.viewCustomerAccountDetails).click({force:true});
    cy.wait(3000);
    cy.get(this.locators.clickOnYes).click({force:true});
    cy.wait(3000);
    cy.contains('Account Details').should('exist');
    cy.wait(3000);

  }

  SettlementTestPage_26() {
   cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.settlementAmount).type('100');
    cy.wait(1000);
    cy.get(this.locators.remark).type('This is ok');
    cy.wait(1000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.installmentAmount).type('100');
    cy.wait(1000);
    cy.get(this.locators.dueDate).click({force:true});
    cy.get('.bs-datepicker-body span').not('.disabled').not('.is-other-month').then($dates => {
      const validDates = Cypress._.filter($dates, el => {
        const day = parseInt(el.innerText);
        return !isNaN(day);
      });
      // Pick a random date from the list
      const randomIndex = Cypress._.random(0, validDates.length - 1);
      const randomDate = validDates[randomIndex];
      // Click the random date
      cy.wrap(randomDate).click({force:true});
    });
    cy.wait(1000);
    cy.get(this.locators.uploadDocument).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.selectDateSettlement).select('Yes');
    cy.wait(1000);
    cy.get(this.locators.dateOfDeath).click({force:true});
    cy.wait(1000);
    cy.get('.bs-datepicker-body span').not('.disabled').not('.is-other-month').then($dates => {
      const validDates = Cypress._.filter($dates, el => {
        const day = parseInt(el.innerText);
        return !isNaN(day);
      });
      // Pick a random date from the list
      const randomIndex = Cypress._.random(0, validDates.length - 1);
      const randomDate = validDates[randomIndex];
      // Click the random date
      cy.wrap(randomDate).click({force:true});
    });


  }

  SettlementTestPage_27() {
    cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.settlementAmount).type('100');
    cy.wait(1000);
    cy.get(this.locators.remark).type('This is ok');
    cy.wait(1000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.installmentAmount).type('100');
    cy.wait(1000);
    cy.get(this.locators.dueDate).click({force:true});
    cy.get('.bs-datepicker-body span').not('.disabled').not('.is-other-month').then($dates => {
      const validDates = Cypress._.filter($dates, el => {
        const day = parseInt(el.innerText);
        return !isNaN(day);
      });
      // Pick a random date from the list
      const randomIndex = Cypress._.random(0, validDates.length - 1);
      const randomDate = validDates[randomIndex];
      // Click the random date
      cy.wrap(randomDate).click({force:true});
    });
    cy.wait(1000);
    cy.get(this.locators.uploadDocument).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.selectDateSettlement).select('Yes');
    cy.wait(1000);
    cy.get(this.locators.dateOfDeath).type('02-Oct-2026');
    cy.wait(2000);
    const path = '/tester.jpg'
    cy.contains('Upload').scrollIntoView().first().attachFile(path)
    cy.wait(5000);
  }

  SettlementTestPage_28() {
     cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.settlementAmount).type('100');
    cy.wait(1000);
    cy.get(this.locators.remark).type('This is ok');
    cy.wait(1000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.installmentAmount).type('100');
    cy.wait(1000);
    cy.get(this.locators.dueDate).type('12-Oct-2026');
    cy.wait(1000);
    cy.get(this.locators.uploadDocument).click({force:true});
    cy.wait(1000);
    cy.get('input[type="file"]').first().attachFile('/tester.jpg');
    cy.wait(3000);
    cy.get(this.locators.submit).click({force:true});
    cy.wait(8000);
    cy.contains('Your Settlement Request ID is').invoke('text').then((text) => {
      const id = text.match(/\d+/)[0]; // extract digits using RegEx
      cy.wrap(id).as('requestId');     // save the ID for later use
    });

  }

  SettlementTestPage_29() {
     cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.settlementAmount).type('100');
    cy.wait(2000);
    cy.get(this.locators.remark).type('This is ok');
    cy.wait(2000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(2000);
    cy.get(this.locators.installmentAmount).type('100');
    cy.wait(2000);
    cy.get(this.locators.dueDate).type('20-Oct-26')
    cy.wait(2000);
    cy.get(this.locators.uploadDocument).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.selectDateSettlement).select('Yes');
    cy.wait(1000);
    cy.get(this.locators.dateOfDeath).type('10-Oct-26');
    cy.wait(1000);
    cy.wait(2000);
    cy.get('input[type="file"]').first().attachFile('tester.jpg');
    cy.wait(3000);
    cy.get('input[type="file"]').eq(1).attachFile('tester.jpg');
    cy.wait(3000);
    cy.get(this.locators.submit).click({force:true});
    cy.wait(8000);
    cy.contains('Your Settlement Request ID is').invoke('text').then((text) => {
      const id = text.match(/\d+/)[0]; // extract digits using RegEx
      cy.wrap(id).as('requestId');     // save the ID for later use
    });

  }

  SettlementTestPage_30() {
cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.contains('Basic Information').should('exist');
    cy.wait(500);
    cy.contains('Current Bucket').should('exist');
    cy.wait(500);
    cy.contains('Charges Outstanding').should('exist');
    cy.wait(500);
    cy.contains('Principal Outstanding').should('exist');
    cy.wait(500);
    cy.contains('Interest Outstanding').should('exist');
    cy.wait(500);
    cy.contains('Number of EMIs Due').should('exist');
    cy.wait(500);


  }


  SettlementTestPage_31() {
   cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.viewCustomerAccountDetails).click({force:true});
    cy.wait(3000);
    cy.get(this.locators.clickOnYes).click({force:true});
    cy.wait(3000);
    cy.contains('Account Details').should('exist');
    cy.wait(3000);

  }

  SettlementTestPage_32() {
  cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.contains('Number of Installments:').should('exist');
    cy.wait(1000);
    cy.contains('Settlement Amount (Rs):').should('exist');
    cy.wait(1000);
    cy.contains('Settlement Date for Dues Calculation:').should('exist');
    cy.wait(1000);

  }

  SettlementTestPage_33() {
   cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.contains('Waiver Details').should('exist');
    cy.wait(1000);
    cy.contains('Charge Type').should('exist');
    cy.wait(1000);
    cy.contains('Amount As Per CBS (Rs)').should('exist');
    cy.wait(1000);
    cy.contains('Apportionment Amount (Rs)').should('exist');
    cy.wait(1000);

  }

  SettlementTestPage_34() {
      cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get('.inner-layout-container').scrollTo('bottom');
    cy.wait(1000);
    cy.contains('Settlement Remarks:').should('exist');
    cy.wait(1000);

  }

  SettlementTestPage_35() {
    cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get('.inner-layout-container').scrollTo('bottom');
    cy.wait(1000);
    cy.contains('One Time Settlement (Preferred)').should('exist');
    cy.wait(1000);

  }

  SettlementTestPage_36() {
  cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.numberOfInstallment).select('2');
    cy.wait(1000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get('.inner-layout-container').scrollTo('bottom');
    cy.wait(1000);
    cy.contains('Staggered Settlement (Maximum 3').should('exist');
    cy.wait(1000);

  }

  SettlementTestPage_37() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.clickOnSearch).click({force:true});
    cy.wait(1000);
   cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.numberOfInstallment).select('2');
    cy.wait(1000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get('.inner-layout-container').scrollTo('bottom');
    cy.wait(1000);
    cy.contains('Staggered Settlement (Maximum 3').should('exist');
    cy.wait(1000);
    cy.contains('S.No').should('exist');
    cy.wait(1000);
    cy.contains('1').should('exist');
    cy.wait(1000);
    cy.contains('2').should('exist');
    cy.wait(1000);

  }

  SettlementTestPage_38() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.clickOnSearch).click({force:true});
    cy.wait(1000);
    cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.numberOfInstallment).select('2');
    cy.wait(1000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get('.inner-layout-container').scrollTo('bottom');
    cy.wait(1000);
    cy.contains('Staggered Settlement (Maximum 3').should('exist');
    cy.wait(1000);
    cy.contains('S.No').should('exist');
    cy.wait(1000);
    cy.contains('Installment Amount (₹)').should('exist');
    cy.wait(1000);
    cy.contains('Installment Due Date').should('exist');
    cy.wait(1000);

  }

  SettlementTestPage_39() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.clickOnSearch).click({force:true});
    cy.wait(1000);
    cy.get('.mt-4 > .card-content').scrollTo('right');
    cy.wait(1000);
    cy.get('.pagination-count > .form-select').select('50');
    cy.wait(1000);
    cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.numberOfInstallment).select('2');
    cy.wait(1000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get('.inner-layout-container').scrollTo('bottom');
    cy.wait(1000);
    cy.contains('Staggered Settlement (Maximum 3').should('exist');
    cy.wait(1000);
    cy.get(this.locators.dueDate).click({force:true});
    cy.get('.bs-datepicker-body span').not('.disabled').not('.is-other-month').then($dates => {
      const validDates = Cypress._.filter($dates, el => {
        const day = parseInt(el.innerText);
        return !isNaN(day);
      });
      // Pick a random date from the list
      const randomIndex = Cypress._.random(0, validDates.length - 1);
      const randomDate = validDates[randomIndex];
      // Click the random date
      cy.wrap(randomDate).click({force:true});
    });
    cy.wait(1000);
    cy.get(this.locators.dueDateOne).click({force:true});
    cy.get('.bs-datepicker-body span').not('.disabled').not('.is-other-month').then($dates => {
      const validDates = Cypress._.filter($dates, el => {
        const day = parseInt(el.innerText);
        return !isNaN(day);
      });
      // Pick a random date from the list
      const randomIndex = Cypress._.random(0, validDates.length - 1);
      const randomDate = validDates[randomIndex];
      // Click the random date
      cy.wrap(randomDate).click({force:true});
    });
    cy.wait(1000);


  }

  SettlementTestPage_40() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
     cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
    cy.wait(1000);
    cy.get(this.locators.clickOnSearch).click({force:true});
    cy.wait(1000);
    cy.get('.mt-4 > .card-content').scrollTo('right');
    cy.wait(1000);
    cy.get('.pagination-count > .form-select').select('50');
   cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();
    cy.get(this.locators.settlementInformation).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.settlementAmount).type('100');
    cy.wait(1000);
    cy.get(this.locators.remark).type('This is ok');
    cy.wait(1000);
    cy.get(this.locators.settlementTranches).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.installmentAmount).type('100');
    cy.wait(1000);
    cy.get(this.locators.dueDate).click({force:true});
    cy.get('.bs-datepicker-body span').not('.disabled').not('.is-other-month').then($dates => {
      const validDates = Cypress._.filter($dates, el => {
        const day = parseInt(el.innerText);
        return !isNaN(day);
      });
      // Pick a random date from the list
      const randomIndex = Cypress._.random(0, validDates.length - 1);
      const randomDate = validDates[randomIndex];
      // Click the random date
      cy.wrap(randomDate).click({force:true});
    });
    cy.wait(1000);
    cy.get(this.locators.uploadDocument).click({force:true});
    cy.wait(1000);
    cy.get(this.locators.selectDateSettlement).select('Yes');
    cy.wait(1000);
  }

 
SettlementTestPage_41(){
cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
cy.wait(1000);
cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
cy.wait(1000);
cy.get(this.locators.clickOnSearch).click({force:true});
cy.wait(1000);
cy.get('.mt-4 > .card-content').scrollTo('right');
cy.wait(1000);
cy.get('.pagination-last > .page-link').should('exist').scrollIntoView().click({force:true});
cy.wait(4000);
const checkAccounts=()=>{
cy.get('tbody > tr').should('have.length.greaterThan',0).then($rows=>{
const totalAccounts=$rows.length;
cy.log(`Accounts on current page: ${totalAccounts}`);
const tryAccount=(index=0)=>{
if(index>=totalAccounts){
cy.log('No suitable account found on this page.');
cy.get('.pagination-prev > .page-link').then($prev=>{
const disabled=$prev.is(':disabled')||$prev.hasClass('disabled')||$prev.attr('aria-disabled')==='true';
if(disabled){throw new Error('Request Settlement popup not found.');}
cy.wrap($prev).scrollIntoView().click({force:true});
cy.wait(3000);
checkAccounts();
});
return;
}
cy.log(`Checking account ${index+1} of ${totalAccounts}`);
cy.get('tbody > tr').eq(index).find('#config-button').scrollIntoView().click({force:true});
cy.wait(5000);
cy.get('body').then($body=>{
const pageText=$body.text();
if(pageText.includes('Warning!')&&pageText.includes('A settlement request for this account')&&pageText.includes('has already been created and is still open')){
cy.log('Existing settlement warning found. Trying next account.');
tryAccount(index+1);
return;
}
const modal=$body.find('.modal-body:visible').filter(function(){
return Cypress.$(this).text().includes('Request Settlement');
});
const yesButton=modal.find('button').filter(function(){
return Cypress.$(this).text().trim().toLowerCase()==='yes';
});
if(yesButton.length>0){
cy.log('Request Settlement popup found. Clicking Yes.');
cy.wrap(yesButton.first()).click({force:true});
cy.wait(5000);
cy.log('Settlement confirmation accepted.');
return;
}
cy.log('No matching popup found. Trying next account.');
tryAccount(index+1);
});
};
tryAccount();
});
};
checkAccounts();
cy.get(this.locators.settlementInformation).click({force:true});
cy.wait(1000);
cy.get(this.locators.settlementAmount).type('100');
cy.wait(1000);
cy.get(this.locators.remark).type('This is ok');
cy.wait(1000);
cy.get(this.locators.settlementTranches).click({force:true});
cy.wait(1000);
cy.get(this.locators.installmentAmount).type('100');
cy.wait(1000);
cy.get(this.locators.dueDate).click({force:true});
cy.get('.bs-datepicker-body span').not('.disabled').not('.is-other-month').then($dates=>{
const validDates=Cypress._.filter($dates,el=>{
const day=parseInt(el.innerText.trim(),10);
return !isNaN(day);
});
if(validDates.length===0){throw new Error('No valid due dates available.');}
const randomIndex=Cypress._.random(0,validDates.length-1);
cy.wrap(validDates[randomIndex]).click({force:true});
});
cy.wait(1000);
cy.get(this.locators.uploadDocument).click({force:true});
cy.wait(1000);
cy.get(this.locators.selectDateSettlement).select('Yes');
cy.wait(1000);
cy.contains('Request Letter').should('exist');
cy.wait(1000);
cy.contains('Death Certificate').should('exist');
}


  SettlementTestPage_42(){
cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
cy.wait(1000);
cy.contains("Request Settlement").scrollIntoView().should("be.visible").click({force:true});
cy.wait(1000);
cy.get(this.locators.clickOnSearch).click({force:true});
cy.wait(2000);
cy.get('.mt-4 > .card-content').scrollTo('right');
cy.wait(1000);
cy.get('.pagination-count > .form-select').select('50');
cy.wait(2000);
cy.get('.pagination-last > .page-link').click({force:true});
cy.wait(2000);
const checkAccounts=()=>{
cy.get('tbody > tr').should('have.length.greaterThan',0).then($rows=>{
const totalAccounts=$rows.length;

const tryAccount=(index=0)=>{
if(index>=totalAccounts){
cy.get('.pagination-prev > .page-link').then($prev=>{
const disabled=$prev.is(':disabled')||$prev.hasClass('disabled')||$prev.attr('aria-disabled')==='true';
if(disabled){
throw new Error('No suitable account found in the available pages.');
}
cy.wrap($prev).scrollIntoView().click({force:true});
cy.wait(5000);
checkAccounts();
});
return;
}

cy.log(`Checking account ${index+1} of ${totalAccounts}`);

cy.get('tbody > tr').eq(index).find('#config-button').scrollIntoView().click({force:true});
cy.wait(5000);

cy.get('body').then($body=>{
const bodyText=$body.text().toLowerCase();

if(bodyText.includes('a settlement request for this account')&&bodyText.includes('has already been created')){
cy.log('Settlement already exists. Trying next account.');
tryAccount(index+1);
return;
}

const visibleModal=$body.find('.modal:visible,.modal-dialog:visible');
const modalText=visibleModal.text().toLowerCase();

if(modalText.includes('are you sure you want to proceed with settlement request?')){
cy.get('#confirm-dialog-okay').click({force:true});
cy.wait(2000);
fillSettlementForm();
return;
}

const yesButton=visibleModal.find('button').filter(function(){
return Cypress.$(this).text().trim().toLowerCase()==='yes';
});

if(yesButton.length){
cy.wrap(yesButton.first()).click({force:true});
cy.wait(2000);
fillSettlementForm();
return;
}

cy.log('Expected confirmation popup not found. Trying next account.');
tryAccount(index+1);
});
};

tryAccount();
});
};

const fillSettlementForm=()=>{
cy.get(this.locators.settlementInformation).click({force:true});
cy.wait(1000);
cy.get(this.locators.settlementAmount).clear().type('100');
cy.wait(1000);
cy.get(this.locators.remark).clear().type('This is ok');
cy.wait(1000);
cy.get(this.locators.settlementTranches).click({force:true});
cy.wait(1000);
cy.get(this.locators.installmentAmount).clear().type('100');
cy.wait(1000);
cy.get(this.locators.dueDate).click({force:true});
cy.wait(1000);

cy.get('.bs-datepicker-body span')
.not('.disabled')
.not('.is-other-month')
.then($dates=>{
const validDates=Cypress._.filter($dates,el=>{
return !isNaN(parseInt(el.innerText.trim(),10));
});

if(!validDates.length){
throw new Error('No valid due dates available.');
}

cy.wrap(validDates[Cypress._.random(0,validDates.length-1)]).click({force:true});
});

cy.wait(1000);
cy.get(this.locators.uploadDocument).click({force:true});
cy.wait(1000);
cy.get(this.locators.selectDateSettlement).select('Yes');
cy.wait(1000);
cy.contains('Request Letter').should('exist');
cy.contains('Death Certificate').should('exist');
cy.get('input[type="file"]').first().attachFile('/tester.jpg');
cy.wait(2000);
};

checkAccounts();
}
NavigateToSettlement() {
cy.contains('Settlement').click({ force: true });
cy.wait(2000);
cy.contains('Request Settlement').click({ force: true });
cy.wait(2000);
cy.get(this.locators.Flagged_As_Eligible).select('Yes');
cy.wait(2000);
cy.get(this.locators.searchbutton).click({ force: true });
cy.wait(5000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(5000);
cy.contains('Principal Outstanding').click({ force: true });
cy.wait(2000);
cy.get('#loan-grid-column-filter-button').click({ force: true });
cy.wait(2000);
cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView();

cy.wait(1000);

cy.get('.pagination-last > .page-link')
    .click({ force: true });

cy.wait(5000);

const checkAccounts = () => {

    // cy.get('[name="itemsPerPage"]')
    //     .select('50');

    cy.wait(2000);

    cy.get('tbody > tr')
        .should('have.length.greaterThan', 0)
        .then($rows => {

            const totalAccounts = $rows.length;

            cy.log(`Accounts on current page: ${totalAccounts}`);

            const tryAccount = (index = 0) => {

                if (index >= totalAccounts) {

                    cy.log('No suitable account found on this page.');

                    cy.get('.pagination-prev > .page-link')
                        .should('exist')
                        .then($prev => {

                            const disabled =
                                $prev.is(':disabled') ||
                                $prev.hasClass('disabled') ||
                                $prev.attr('aria-disabled') === 'true';

                            if (disabled) {
                                throw new Error(
                                    'No suitable account found. First page reached.'
                                );
                            }

                            cy.log('Moving to previous page.');

                            cy.wrap($prev)
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(4000);

                            checkAccounts();
                        });

                    return;
                }

                cy.log(`Checking account ${index + 1} of ${totalAccounts}`);

                cy.get('tbody > tr')
                    .eq(index)
                    .then($row => {

                        const principalText = $row
                            .find('td:nth-child(6)')
                            .text()
                            .trim();

                        const principalOutstanding = parseFloat(
                            principalText.replace(/[^0-9.-]/g, '')
                        );

                        cy.log(
                            `Principal Outstanding: ${principalOutstanding}`
                        );

                        if (principalOutstanding > 0) {

                            cy.log(
                                'Principal Outstanding is greater than 0. Clicking Action button.'
                            );

                            cy.wrap($row)
                                .find('#config-button')
                                .scrollIntoView()
                                .click({ force: true });

                            cy.wait(5000);

                            cy.get('body').then($body => {

                                const warningExists = $body
                                    .text()
                                    .includes(
                                        'A settlement request for this account'
                                    );

                                if (warningExists) {

                                    cy.log(
                                        'Warning found. Trying next account.'
                                    );

                                    tryAccount(index + 1);

                                    return;
                                }

                                const yesButton = $body
                                    .find('.modal-body:visible')
                                    .find('button')
                                    .filter(function () {

                                        return Cypress.$(this)
                                            .text()
                                            .trim()
                                            .toLowerCase() === 'yes';

                                    });

                                if (yesButton.length > 0) {

                                    cy.log(
                                        'YES popup found. Clicking Yes.'
                                    );

                                    cy.wrap(yesButton)
                                        .first()
                                        .click({ force: true });

                                    cy.log(
                                        'Settlement confirmation accepted.'
                                    );

                                    return;
                                }

                                cy.wait(3000);

                                cy.get('body').then($bodyRetry => {

                                    const retryWarning = $bodyRetry
                                        .text()
                                        .includes(
                                            'A settlement request for this account'
                                        );

                                    if (retryWarning) {

                                        cy.log(
                                            'Warning found after wait. Trying next account.'
                                        );

                                        tryAccount(index + 1);

                                        return;
                                    }

                                    const retryYesButton = $bodyRetry
                                        .find('.modal-body:visible')
                                        .find('button')
                                        .filter(function () {

                                            return Cypress.$(this)
                                                .text()
                                                .trim()
                                                .toLowerCase() === 'yes';

                                        });

                                    if (retryYesButton.length > 0) {

                                        cy.log(
                                            'YES popup found after wait. Clicking Yes.'
                                        );

                                        cy.wrap(retryYesButton)
                                            .first()
                                            .click({ force: true });

                                        return;
                                    }

                                    cy.log(
                                        'No popup found. Trying next account.'
                                    );

                                    tryAccount(index + 1);
                                });
                            });

                        } else {

                            cy.log(
                                `Principal Outstanding is ${principalOutstanding}. Skipping account.`
                            );

                            tryAccount(index + 1);
                        }
                    });
            };

            tryAccount();
        });
};

checkAccounts();

}
NavigateToSettlementRequestInformationPage(){
cy.get('[heading="Settlement Information"] > .panel > .panel-heading > .panel-title > .accordion-toggle > .btn').contains('Settlement Information').click({force:true});
cy.wait(2000);
cy.get('#settlementRemarks').type('ok');
cy.wait(2000);
cy.get('app-basic-information > .row > :nth-child(3)')
    .invoke('text')
    .then(amountText => {

        const principalOutstanding = parseFloat(
            amountText.replace(/[^0-9.]/g, '')
        );

        // Calculate exactly 15% waiver
        const waiverAmount = principalOutstanding * 0.20;

        // Settlement amount = 85% of outstanding
        const settlementAmount = principalOutstanding - waiverAmount;

        cy.log(`Principal Outstanding: ₹${principalOutstanding}`);
        cy.log(`16% Waiver Amount: ₹${waiverAmount.toFixed(2)}`);
        cy.log(`Settlement Amount: ₹${settlementAmount.toFixed(2)}`);

        cy.get('#settlementAmt')
            .clear()
            .type(settlementAmount.toFixed(2));
    });
cy.wait(2000);



}

Submittingthesettlementforapproval() {

    const path = 'cypress/fixtures/report.png';

    // Get Settlement Amount
    cy.get('#settlementAmt')
        .should('exist')
        .invoke('val')
        .then(settlementAmount => {

            expect(settlementAmount, 'Settlement Amount')
                .to.not.be.empty;

            // Open Settlement Tranches
            cy.get('[heading="Settlement Tranches"] > .panel > .panel-heading > .panel-title > .accordion-toggle > .btn').click({ force: true });
            cy.wait(2000);

            // Enter same Settlement Amount in Installment Amount
            cy.get('#installmentAmount-').should('exist').clear({ force: true }).type(String(settlementAmount), { force: true });

            // Enter random future date - dd-MMM-yy
            cy.get('#installmentDate-')
                .should('exist')
                .click({ force: true })
                .then($input => {

                    const date = new Date();

                    // Random future date between 1 and 30 days
                    date.setDate(
                        date.getDate() +
                        Math.floor(Math.random() * 30) + 1
                    );

                    const day = String(date.getDate()).padStart(2, '0');
                    const month = date.toLocaleString('en-US', {
                        month: 'short'
                    });
                    const year = String(date.getFullYear()).slice(-2);

                    const futureDate = `${day}-${month}-${year}`;

                    cy.log(`Future Installment Date: ${futureDate}`);

                    cy.wrap($input).clear({ force: true }).type(futureDate, { force: true });
                });

            cy.wait(1000);
            cy.get('#fileInputChange-0').should('exist').click({ force: true });
            cy.get('input[type="file"]').first().selectFile(path, { force: true });
            cy.wait(2000);
            cy.contains('button', 'Submit').should('exist').click({ force: true });
        });
        cy.wait(6000);
     cy.contains('Settlement request raised successfully')
    .should('exist')
    .invoke('text')
    .should(
        'match',
        /Settlement request raised successfully\.\s*Your Settlement Request ID is \d+\./
    );

}
 
SettlementTestPage_44() {
  cy.contains('Settlement').scrollIntoView().click({ force: true });
  cy.wait(2000);

  cy.contains('Request Settlement').scrollIntoView().click({ force: true });
  cy.wait(2000);

  cy.get(this.locators.Flagged_As_Eligible).select('Yes');
  cy.wait(1000);

  cy.get(this.locators.searchbutton).click({ force: true });
  cy.wait(4000);

  cy.get('#loan-grid-column-filter-button').click({ force: true });
  cy.wait(2000);
  cy.contains('Principal Outstanding').click({ force: true });
  cy.wait(1000);
  cy.get('#loan-grid-column-filter-button').click({ force: true });
  cy.wait(2000);

  cy.get('.pagination-count > .form-select').then($select => {
    if ($select.length) {
      cy.wrap($select).select('50');
      cy.wait(2000);
    }
  });

  cy.get('.pagination-last > .page-link')
    .should('exist')
    .scrollIntoView()
    .click({ force: true });

  cy.wait(4000);

  const fillSettlementForm = () => {
    cy.get('[heading="Settlement Information"] > .panel > .panel-heading > .panel-title > .accordion-toggle > .btn')
      .contains('Settlement Information')
      .click({ force: true });

    cy.wait(1000);
    cy.get('#settlementRemarks').clear().type('ok');
    cy.wait(1000);

    cy.get('app-basic-information > .row > :nth-child(3)')
      .invoke('text')
      .then(amountText => {
        const principalOutstanding = parseFloat(
          amountText.replace(/[^0-9.]/g, '')
        );

        if (!Number.isFinite(principalOutstanding) || principalOutstanding <= 0) {
          throw new Error(`Invalid Principal Outstanding: ${amountText}`);
        }

        // 16% waiver means the settlement amount is 84% of outstanding.
        const waiverAmount = principalOutstanding * 0.20;
        const settlementAmount = principalOutstanding - waiverAmount;

        cy.log(`Principal Outstanding: ${principalOutstanding}`);
        cy.log(`Waiver Amount (16%): ${waiverAmount.toFixed(2)}`);
        cy.log(`Settlement Amount: ${settlementAmount.toFixed(2)}`);

        cy.get('#settlementAmt')
          .clear()
          .type(settlementAmount.toFixed(2));
      });

    cy.wait(1000);

    cy.get('[heading="Settlement Tranches"] > .panel > .panel-heading > .panel-title > .accordion-toggle > .btn')
      .click({ force: true });

    cy.wait(1000);

    cy.get('#settlementAmt').invoke('val').then(settlementAmount => {
      cy.get('#installmentAmount-')
        .should('exist')
        .clear({ force: true })
        .type(String(settlementAmount), { force: true });
    });

    cy.get('#installmentDate-')
      .should('exist')
      .click({ force: true })
      .then($input => {
        const date = new Date();
        date.setDate(date.getDate() + Math.floor(Math.random() * 30) + 1);

        const day = String(date.getDate()).padStart(2, '0');
        const month = date.toLocaleString('en-US', { month: 'short' });
        const year = String(date.getFullYear()).slice(-2);
        const futureDate = `${day}-${month}-${year}`;

        cy.log(`Installment Date: ${futureDate}`);

        cy.wrap($input)
          .clear({ force: true })
          .type(futureDate, { force: true });
      });

    cy.wait(1000);

    const path = 'cypress/fixtures/report.png';

    cy.get('#fileInputChange-0').should('exist').click({ force: true });
    cy.get('input[type="file"]')
      .first()
      .selectFile(path, { force: true });

    cy.wait(2000);

    cy.contains('button', 'Submit')
      .should('exist')
      .click({ force: true });

    cy.wait(6000);

    cy.contains('Settlement request raised successfully')
      .should('exist');

    cy.contains('Your Settlement Request ID is')
      .should('exist')
      .invoke('text')
      .then(text => {
        const match = text.match(/\d+/);

        if (!match) {
          throw new Error(`Settlement Request ID not found in: ${text}`);
        }

        const requestId = match[0];

        cy.wrap(requestId).as('requestId');
        cy.writeFile('cypress/fixtures/requestId.json', {
          requestId: requestId
        });

        cy.log(`Settlement Request ID: ${requestId}`);
      });

    cy.wait(2000);

    cy.contains('My Requests')
      .scrollIntoView()
      .click({ force: true });

    cy.wait(3000);

    cy.get(this.locators.underevaluation).click({ force: true });
    cy.wait(2000);

    cy.get('.pagination-count > .form-select').then($select => {
      if ($select.length) {
        cy.wrap($select).select('50');
        cy.wait(2000);
      }
    });

    cy.get('div.card-content.overflow-auto').scrollTo('bottom');
    cy.wait(1000);

    cy.get('@requestId').then(requestId => {
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .click({ force: true });
    });
  };

  const checkAccounts = () => {
    cy.get('tbody > tr')
      .should('have.length.greaterThan', 0)
      .then($rows => {
        const totalAccounts = $rows.length;

        const tryAccount = (index = 0) => {
          if (index >= totalAccounts) {
            cy.get('.pagination-prev > .page-link')
              .should('exist')
              .then($prev => {
                const disabled =
                  $prev.is(':disabled') ||
                  $prev.hasClass('disabled') ||
                  $prev.attr('aria-disabled') === 'true';

                if (disabled) {
                  throw new Error('No eligible account found on any page.');
                }

                cy.wrap($prev)
                  .scrollIntoView()
                  .click({ force: true });

                cy.wait(3000);
                checkAccounts();
              });

            return;
          }

          cy.get('tbody > tr').eq(index).then($row => {
            const principalText = $row.find('td:nth-child(6)').text().trim();

            const principalOutstanding = parseFloat(
              principalText.replace(/[^0-9.-]/g, '')
            );

            cy.log(
              `Account ${index + 1}: Principal Outstanding = ${principalOutstanding}`
            );

            if (!Number.isFinite(principalOutstanding) || principalOutstanding <= 0) {
              tryAccount(index + 1);
              return;
            }

            cy.wrap($row)
              .find('#config-button')
              .scrollIntoView()
              .click({ force: true });

            cy.wait(3000);

            cy.get('body').then($body => {
              const bodyText = $body.text().toLowerCase();

              if (
                bodyText.includes('a settlement request for this account') &&
                bodyText.includes('has already been created')
              ) {
                cy.log('Existing settlement found. Trying next account.');
                tryAccount(index + 1);
                return;
              }

              const modal = $body.find('.modal-body:visible');

              const yesButton = modal.find('button').filter(function() {
                return Cypress.$(this).text().trim().toLowerCase() === 'yes';
              });

              if (yesButton.length > 0) {
                cy.wrap(yesButton.first()).click({ force: true });
                cy.wait(3000);
                fillSettlementForm();
                return;
              }

              const okayButton = $body.find('#confirm-dialog-okay:visible');

              if (okayButton.length > 0) {
                cy.wrap(okayButton.first()).click({ force: true });
                cy.wait(3000);
                fillSettlementForm();
                return;
              }

              cy.log('No matching confirmation popup. Trying next account.');
              tryAccount(index + 1);
            });
          });
        };

        tryAccount();
      });
  };

  checkAccounts();
}

  

  SettlementTestPage_45() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.action).select('Recommend');
      cy.wait(1000);
      cy.get(this.locators.addRemark).type('This is ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(3000);
      cy.get('.ngx-toastr').contains('Status updated for selected account(s) successfully.').should('exist');
      cy.wait(3000);
    });

  }

 SettlementTestPage_46(){
cy.readFile('cypress/fixtures/requestId.json').then((data)=>{
const requestId=String(data.requestId);
cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
cy.wait(1000);
cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
cy.wait(4000);
cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
cy.wait(2000);
cy.get('.pagination-count > .form-select').select('50');
cy.wait(2000);
cy.get('div.card-content.overflow-auto').scrollTo('bottom');
cy.wait(1000);
cy.get('table').contains('a',requestId).should('exist').scrollIntoView().closest('tr').find('input[type="checkbox"]').check({force:true});
cy.wait(1000);
cy.get('table').contains('a',requestId).should('exist').click({force:true});
cy.wait(2000);
cy.contains('Settlement').should('exist');
cy.wait(1000);
cy.get(this.locators.uploadDocument).click({force:true});
cy.wait(1000);
cy.get(':nth-child(2) > label > a').should('exist').click({force:true});
cy.wait(2000);
});
}
  

  SettlementTestPage_47() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.action).select('Deny');
      cy.wait(1000);
      //cy.get(this.locators.addRemark).type('This is ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(2000);
    cy.get('.ngx-toastr').contains('Remarks are required.').should('exist');
      cy.wait(3000);
    });

  }

  SettlementTestPage_48() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.action).select('Recommend');
      cy.wait(1000);
      cy.get(this.locators.addRemark).type('This is ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(3000);
      cy.get('.toast-message').contains('Status updated for selected account(s) successfully.').should('exist');
      cy.wait(3000);
    });

  }

  SettlementTestPage_49() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.action).select('Recommend');
      cy.wait(1000);
      cy.get(this.locators.addRemark).type('This is ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(3000);
      cy.get('.toast-message').contains('Status updated for selected account(s) successfully.').should('exist');
      cy.wait(3000);
    });

  }

  SettlementTestPage_50() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(5) > .form-select').select('Reject');
      cy.wait(1000);
      //cy.get(this.locators.addRemark).type('This is ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(2000);
      cy.get('.ngx-toastr').contains('Rejection reason is required when rejecting a settlement.').should('exist');
      cy.wait(3000);
    });

  }

  SettlementTestPage_51() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      // cy.get(this.locators.clickOnUpdateButton).click({force:true});
      // cy.wait(1000);
      // cy.get(this.locators.action).select('Recommend');
      // cy.wait(1000);
      // cy.get(this.locators.addRemark).type('This is ok');
      // cy.wait(1000);
      // cy.get(this.locators.clickOnSubmit).click({force:true});
      // cy.wait(3000);
      // cy.get('').contains('Status updated for selected account(s) successfully.').should('exist');
      // cy.wait(3000);
      cy.get(this.locators.uploadDocument).click({force:true});
      cy.wait(1000);
     cy.get(':nth-child(2) > label > a').click({force:true});
      cy.wait(1000);

    });

  }

  SettlementTestPage_52() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      // cy.get(this.locators.clickOnUpdateButton).click({force:true});
      // cy.wait(1000);
      // cy.get(this.locators.action).select('Recommend');
      // cy.wait(1000);
      // cy.get(this.locators.addRemark).type('This is ok');
      // cy.wait(1000);
      // cy.get(this.locators.clickOnSubmit).click({force:true});
      // cy.wait(3000);
      // cy.get('').contains('Status updated for selected account(s) successfully.').should('exist');
      // cy.wait(3000);
      cy.get(this.locators.uploadDocument).click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(2) > label > a').click({force:true});
      cy.wait(1000);

    });

  }

  SettlementTestPage_53() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(5) > .form-select').select('Reject');
      cy.wait(1000);
      cy.get(':nth-child(7) > .form-control').type('This is not ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(2000);
      cy.get('.ngx-toastr').contains('Rejection reason is required when rejecting a settlement.').should('exist');
      cy.wait(3000);
    });

  }

  SettlementTestPage_54() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.contains('Summary Of Open Settlements').should('exist');
      cy.wait(1000);
      cy.contains('Current Status').should('exist');
      cy.wait(1000);
      cy.contains('Count').should('exist');
      cy.wait(1000);
      cy.contains('Amount (₹)').should('exist');
      cy.wait(1000);
      cy.contains('Total').should('exist');
      cy.wait(1000);
    })
  }

  SettlementTestPage_55() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.contains('Summary Of Closed Settlements').should('exist');
      cy.wait(1000);
      cy.contains('Current Status').should('exist');
      cy.wait(1000);
      cy.contains('Count').should('exist');
      cy.wait(1000);
      cy.contains('Amount (₹)').should('exist');
      cy.wait(1000);
      cy.contains('Total').should('exist');
      cy.wait(1000);
    })
  }

  SettlementTestPage_56() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.contains('Aging From Requested Date (Open Settlements)').should('exist');
      cy.wait(1000);
      cy.contains('Day Range').should('exist');
      cy.wait(1000);
      cy.contains('Count').should('exist');
      cy.wait(1000);
      cy.contains('Amount (₹)').should('exist');
      cy.wait(1000);
      cy.contains('Total').should('exist');
      cy.wait(1000);
    })
  }

  SettlementTestPage_57() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.contains('Aging Since Last Actioned (Open Settlements)').should('exist');
      cy.wait(1000);
      cy.contains('Day Range').should('exist');
      cy.wait(1000);
      cy.contains('Count').should('exist');
      cy.wait(1000);
      cy.contains('Amount (₹)').should('exist');
      cy.wait(1000);
      cy.contains('Total').should('exist');
      cy.wait(1000);
    })
  }

  SettlementTestPage_58() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(':nth-child(1) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(2) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(3) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(4) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);

    })
  }

  SettlementTestPage_59() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(':nth-child(1) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(2) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(3) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(4) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);

    })
  }

  SettlementTestPage_60() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(':nth-child(1) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
    //   cy.get(':nth-child(1) > .enc-card-content > .table > tbody > :nth-child(1) > .w-50 > .status-link').click({force:true});
    //   cy.wait(1000);

    })
  }

  SettlementTestPage_61() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(':nth-child(1) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
    //   cy.get(':nth-child(1) > .enc-card-content > .table > tbody > :nth-child(2) > .w-50 > .status-link').click({force:true});
    //   cy.wait(1000);

    })
  }

  SettlementTestPage_62() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(':nth-child(1) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
    //   cy.get(':nth-child(1) > .enc-card-content > .table > tbody > :nth-child(2) > .w-50 > .status-link').click({force:true});
    //   cy.wait(1000);

    })
  }

  SettlementTestPage_63() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(':nth-child(1) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(1) > .enc-card-content > .table > tbody > :nth-child(2) > .w-50 > .status-link').click({force:true});
      cy.wait(1000);
      cy.contains('Settlement Request ID').should('exist');
      cy.wait(1000);
      cy.contains('Account Number').should('exist');
      cy.wait(1000);
      cy.contains('Customer Name').should('exist');
      cy.wait(1000);
      cy.contains('Settlement Amount (₹)').should('exist');
      cy.wait(1000);
    })
  }

  SettlementTestPage_64() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Customer Accepted Offer');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
    })
  }

  SettlementTestPage_65() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Customer Accepted Offer');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
      cy.get('.link > a').then(($links) => {
        const randomIndex = Math.floor(Math.random() * $links.length);
        cy.wrap($links[randomIndex]).click({force:true}); // or perform other actions
      });
    })
    cy.wait(1000);
    cy.get(this.locators.workflowHistory).click({force:true});
    cy.wait(1000);

  }

  SettlementTestPage_66() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Customer Accepted Offer');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
      cy.get('.link > a').then(($links) => {
        const randomIndex = Math.floor(Math.random() * $links.length);
        cy.wrap($links[randomIndex]).click({force:true}); // or perform other actions
      });
    })
    cy.wait(1000);

  }

  SettlementTestPage_67() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Customer Accepted Offer');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
      cy.get('.link > a').then(($links) => {
        const randomIndex = Math.floor(Math.random() * $links.length);
        cy.wrap($links[randomIndex]).click({force:true});
      });
    })
    cy.wait(1000);

  }

  SettlementTestPage_68() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Customer Accepted Offer');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
    })
    cy.wait(1000);
    cy.contains('Search Results').should('exist');
    cy.wait(1000);

  }

  SettlementTestPage_69() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.contains('Summary Of Open Settlements').should('exist');
      cy.wait(1000);
      cy.contains('Summary Of Closed Settlements').should('exist');
      cy.wait(1000);
    })


  }

  SettlementTestPage_70() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.agingStatus).select('>10');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
    })

  }

    SettlementTestPage_71() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation1).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.action).select('Recommend');
      cy.wait(1000);
      cy.get(this.locators.addRemark).type('This is ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(3000);
      cy.get('.toast-message').contains('Status updated for selected account(s) successfully.').should('exist');
      cy.wait(3000);
    });

  }

    SettlementTestPage_72() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation1).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.action).select('Recommend');
      cy.wait(1000);
      cy.get(this.locators.addRemark).type('This is ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(3000);
      cy.get('.toast-message').contains('Status updated for selected account(s) successfully.').should('exist');
      cy.wait(3000);
    });

  }

    SettlementTestPage_73() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
        cy.contains("My Action Queue").scrollIntoView().should("exist").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation1).click({force:true});
      cy.wait(2000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(2000);
      cy.get('tbody > :nth-child(1) > :nth-child(1) > .form-control-group > .form-check-group > label > input').click({force:true});
      // cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      // cy.wait(1000);
      // cy.get('table')
      //   .contains('a', requestId)
      //   .scrollIntoView()
      //   .should('exist')
      //   .parents('tr')
      //   .find('input[type="checkbox"]')
      //   .check({ force: true });
      // cy.wait(1000);
      // cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(2000);
      cy.contains('Settlement').should('exist');
      cy.wait(2000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(2000);
      cy.get(this.locators.action).select('Deny');
      cy.wait(2000);
      //cy.get(this.locators.addRemark).type('This is ok');
      cy.wait(2000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(2000);
      cy.get('.ngx-toastr').contains('Remarks are required.').should('exist');
      cy.wait(3000);
    });

  }

   SettlementTestPage_74() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation1).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
    cy.get('tbody > :nth-child(1) > :nth-child(1) > .form-control-group > .form-check-group > label > input').click({force:true});
    //   cy.wait(1000);
    //   cy.get('table')
    //     .contains('a', requestId)
    //     .scrollIntoView()
    //     .should('exist')
    //     .parents('tr')
    //     .find('input[type="checkbox"]')
    //     .check({ force: true });
    //   cy.wait(1000);
    //   cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
    //   cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.action).select('Deny');
      cy.wait(1000);
      cy.get(this.locators.addRemark).type('This is NOT ok');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(2000);
      cy.get('.ngx-toastr').contains('Status updated for selected account(s) successfully.').should('exist');
      cy.wait(3000);
    });

  }

  SettlementTestPage_75() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Action Queue").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(4000);
      cy.get(this.locators.clickOnUnderEvaluation).click({force:true});
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50');
      cy.wait(1000);
      cy.get('div.card-content.overflow-auto').scrollTo('bottom');
      cy.wait(1000);
      cy.get('table')
        .contains('a', requestId)
        .scrollIntoView()
        .should('exist')
        .parents('tr')
        .find('input[type="checkbox"]')
        .check({ force: true });
      cy.wait(1000);
      cy.get('table').contains('a', requestId).scrollIntoView().should('exist').click({ force: true });
      cy.wait(1000);
      cy.contains('Settlement').should('exist');
      cy.wait(1000);
      cy.get(this.locators.clickOnUpdateButton).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.action).select('Recommend');
      cy.wait(1000);
      cy.get(this.locators.clickOnSubmit).click({force:true});
      cy.wait(3000);
      cy.get('.toast-message').contains('Remarks are required.').should('exist')
      cy.wait(1000);
    });

  }

    SettlementTestPage_76() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.customerAcceptedOffer).click({force:true});
      cy.wait(2000);
      cy.get(this.locators.clickOnSettlementRequestID).click({force:true});
      cy.wait(2000);
      cy.get(this.locators.uploadDocument).click({force:true});
      cy.wait(1000);
      cy.get('.inner-layout-container').scrollTo('bottom');
      cy.wait(1000);
      cy.contains('Request Letter').should('exist');
      cy.wait(1000);
      cy.contains('Death Certificate').should('exist');
      cy.wait(1000);
    })
  }

    SettlementTestPage_77() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.customerAcceptedOffer).click({force:true});
      cy.wait(2000);
      cy.get(this.locators.clickOnSettlementRequestID).click({force:true});
      cy.wait(2000);
      cy.get(this.locators.uploadDocument).click({force:true});
      cy.wait(1000);
      cy.get('.inner-layout-container').scrollTo('bottom');
      cy.wait(1000);
      cy.contains('Request Letter').scrollIntoView().should('exist');
      cy.wait(1000);
      // cy.contains('Customer Signed Settlement Letter').should('exist');
      // cy.wait(1000);
    cy.get(':nth-child(2) > label > a').click({force:true});
      cy.wait(1000);
      // cy.get(this.locators.customerSignedSettlementLetter).click({force:true});
      // cy.wait(1000);
    })
  }

   SettlementTestPage_78() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Under Evaluation');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
      cy.contains('Search Results').should('exist');
      cy.wait(1000);
    })
  }

     SettlementTestPage_79() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Pending Customer Acceptance');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
      cy.contains('Search Results').should('exist');
      cy.wait(1000);
    })
  }

     SettlementTestPage_80() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Request Rejected');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
      cy.contains('Search Results').should('exist');
      cy.wait(1000);
    })
  }

  SettlementTestPage_81() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.applicationStatus).select('Customer Accepted Offer');
      cy.wait(1000);
      cy.get(this.locators.clickSearchSettlement).click({force:true});
      cy.wait(2000);
      cy.contains('Search Results').should('exist');
      cy.wait(1000);
    })
  }  


   SettlementTestPage_82() {
    // cy.readFile('cypress/fixtures/requestId.json').then((data) => {
    //   const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.dayrangeonetofive).click({force:true});
      cy.wait(1000);
      cy.contains('Open Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);


  }

   SettlementTestPage_83() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.dayrangesixtoten).click({force:true});
      cy.wait(1000);
      cy.contains('Open Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);
    })

  }

   SettlementTestPage_84() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.dayrangemorethanten).click({force:true});
      cy.wait(1000);
      cy.contains('Open Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);
    })

  }

   SettlementTestPage_85() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.lastactiondayrangeonetofive).click({force:true});
      cy.wait(1000);
      cy.contains('Open Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);
    })

  }   

   SettlementTestPage_86() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.lastactiondayrangesixtoten).click({force:true});
      cy.wait(1000);
      cy.contains('Open Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);
    })
  }

   SettlementTestPage_87() {
    cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(':nth-child(1) > .card-header > .info-icon > img').click({force:true});
      cy.wait(1000);
      cy.get(':nth-child(1) > .enc-card-content > .table > tbody > :nth-child(1) > .w-50 > .status-link').click({force:true});
      cy.wait(1000);

    })
  }

   SettlementTestPage_88() {
      cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.lastactiondayrangemorethanten).click({force:true});
      cy.wait(1000);
      cy.contains('Open Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);
    })
  }

   SettlementTestPage_89() {
       cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.requestRejected).click({force:true});
      cy.wait(1000);
      cy.contains('Customer Accepted Offer Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);

    })
  }

   SettlementTestPage_90() {
      cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.pendingCustomerAcceptance).click({force:true});
      cy.wait(1000);
      cy.contains(' Pending Customer Acceptance Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);

    })
  }

   SettlementTestPage_91() {
      cy.readFile('cypress/fixtures/requestId.json').then((data) => {
      const requestId = data.requestId;
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("My Requests").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get(this.locators.nderNuegotiation).click({force:true});
      cy.wait(1000);
      cy.contains('Under Negotiation Settlement(s)').scrollIntoView().should('exist');
      cy.wait(1000);

    })
  }

   SettlementTestPage_92() {
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(1000);
  }

   SettlementTestPage_93() {
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.selectNPAFlag).contains('NPA Flag').parents('li').find('input[type="checkbox"]').click({ force: true });
      cy.wait(1000);
      cy.get('body').click({force:true});
      cy.wait(1000);
      cy.contains('NPA Flag').scrollIntoView().should('exist');
      cy.wait(1000);
  }

   SettlementTestPage_94() {
         cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.selectNPAFlag).contains('Principal Waiver %').parents('li').find('input[type="checkbox"]').click({ force: true });
      cy.wait(1000);
      cy.get('body').click({force:true});
      cy.wait(1000);
  }

   SettlementTestPage_95() {
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.selectNPAFlag).contains('Interest Waiver %').parents('li').find('input[type="checkbox"]').click({ force: true });
      cy.wait(1000);
      cy.get('body').click({force:true});
      cy.wait(1000);
  }

   SettlementTestPage_96() {
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.selectNPAFlag).contains('Current Status').parents('li').find('input[type="checkbox"]').click({ force: true });
      cy.wait(1000);
      cy.get('body').click({force:true});
      cy.wait(1000);
  }

   SettlementTestPage_97() {
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.selectNPAFlag).contains('Requestor').parents('li').find('input[type="checkbox"]').click({ force: true });
      cy.wait(1000);
      cy.get('body').click({force:true});
      cy.wait(1000);
  }

   SettlementTestPage_98() {
         cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.selectNPAFlag).contains('Aging Since Settlement Requested').parents('li').find('input[type="checkbox"]').click({ force: true });
      cy.wait(1000);
      cy.get('body').click({force:true});
      cy.wait(1000);

  }

   SettlementTestPage_99() {
        cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
        cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(1000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(1000);
      cy.get(this.locators.selectNPAFlag).contains('Aging Since Settlement Requested').parents('li').find('input[type="checkbox"]').click({ force: true });
      cy.wait(1000);
      cy.get('body').click({force:true});
      cy.wait(1000);
      cy.get('.inner-layout-container').scrollTo('bottom');
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50', {force: true} );
      cy.wait(1000);

  }

   SettlementTestPage_100() {
      cy.contains("Settlement").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.contains("Search Settlements").scrollIntoView().should("be.visible").click({force:true});
      cy.wait(2000);
      cy.get('#agingStatus').select('>10');
      cy.wait(2000);
      cy.get(this.locators.clickOnSearch).click({force:true});
      cy.wait(2000);
      cy.get(this.locators.configureColumns).click({force:true});
      cy.wait(2000);
      cy.get('body').click({force:true});
      cy.wait(1000);
      cy.get('.inner-layout-container').scrollTo('bottom');
      cy.wait(1000);
      cy.get('.pagination-count > .form-select').select('50', {force: true} );
      cy.wait(1000);
      cy.get('thead > tr > :nth-child(2)').click({force:true});
      cy.wait(1000);
      cy.get('thead > tr > :nth-child(2)').click({force:true});
      cy.wait(1000);
  }


}

export default SettlementPage;
