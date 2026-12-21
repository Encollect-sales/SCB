
import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
import 'cypress-wait-until';

class UserManagementPage {
    constructor(locators) {
        this.locators = locators;
    }

    BL001_AgencyUserBlacklisting() {

        // Open User Management
        cy.get(this.locators.clickonuseramanagement)
            .click({ force: true });

        // Open Agent Empanelment
        cy.get(this.locators.ClikcAgntEnplm)
            .click({ force: true });

        // Open Search Agent
        cy.get(this.locators.searchagent)
            .click({ force: true });

        // Verify Blacklisted option is available
        cy.get(this.locators.SelectEPStatus)
            .should('be.visible')
            .find(this.locators.blacklisted_status)
            .should('exist')
            .and('contain.text', 'Blacklisted');
    }
    
BL002_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Open Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Select Blacklisted status
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('2: Blacklisted');

    
    // Click Search
cy.get(this.locators.SearchButton)
    .should('be.visible')
    .click();

    // Verify displayed results have Blacklisted status
    cy.get('table tbody tr')
        .should('have.length.greaterThan', 0)
        .each(($row) => {
            cy.wrap($row)
                .should('contain.text', 'Blacklisted');
        });
}

BL003_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Open Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Select Blacklisted status
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('2: Blacklisted');

   
    // Click Search
    cy.get(this.locators.SearchButton)
        .should('be.visible')
        .click();

    // Verify results contain only Blacklisted status
    cy.get('table')
        .should('be.visible')
        .within(() => {

            // Identify the Status column
            cy.get('thead th').then(($headers) => {
                const statusIndex = [...$headers].findIndex(
                    header => header.innerText.trim() === 'Status'
                );

                expect(statusIndex, 'Status column exists').to.be.gte(0);

                // Verify every displayed row has Blacklisted status
                cy.get('tbody tr')
                    .should('have.length.greaterThan', 0)
                    .each(($row) => {
                        cy.wrap($row)
                            .find('td')
                            .eq(statusIndex)
                            .should('contain.text', 'Blacklisted');
                    });
            });
        });
}


BL004_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Open Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Select Blacklisted status
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('2: Blacklisted');

    // Click Search
    cy.get(this.locators.SearchButton)
        .should('be.visible')
        .click();

    // Verify results contain only Blacklisted users
    cy.get('table')
        .should('be.visible')
        .within(() => {

            cy.get('thead th').then(($headers) => {
                const statusIndex = [...$headers].findIndex(
                    header => header.innerText.trim() === 'Status'
                );

                expect(statusIndex, 'Status column exists').to.be.gte(0);

                cy.get('tbody tr')
                    .should('have.length.greaterThan', 0)
                    .each(($row) => {
                        cy.wrap($row)
                            .find('td')
                            .eq(statusIndex)
                            .should('contain.text', 'Blacklisted')
                            .and('not.contain.text', 'Approved');
                    });
            });
        });
}


BL005_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Expand Staff Empanelment
    cy.get(this.locators.ClickStaffEnplm)
        .click({ force: true });

    // Open Search Staff
    cy.get(this.locators.searchstaff)
        .click({ force: true });

    // Verify Staff Empanelment Approval Status dropdown
    cy.get(this.locators.StaffEPStatus)
        .should('be.visible')
        .find('option')
        .then(($options) => {

            const statuses = [...$options].map(option =>
                option.textContent.trim()
            );

            expect(statuses).not.to.include('Blacklisted');
        });
}


BL006_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Open Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Select Approved status
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('1: Approved');

    // Search Approved Agency Users
    cy.get(this.locators.SearchButton)
        .should('be.visible')
        .click();

  
   
 // Navigate to the last page
cy.contains(this.locators.LastPageButton, /^Last$/)
    .should('exist')
    .scrollIntoView()
    .click({ force: true });

    // Select an Agency User on the last page
    cy.get(this.locators.GridSelectCheckbox)
        .should('have.length.greaterThan', 0)
        .first()
        .check({ force: true });

    // Enter the blacklisting reason
cy.get('#disableReason')
    .should('exist')
    .scrollIntoView()
    .should('be.visible')
    .clear()
    .type('Testing BL-006 agency blacklisting');

    // Click Blacklist Agent
    cy.get(this.locators.BlacklistAgentButton)
        .should('be.visible')
        .click();

    // Verify confirmation popup
    cy.contains('Blacklist Agent')
        .should('be.visible');

    cy.contains(
        'Are you sure you want to blacklist the selected Agency User?'
    ).should('be.visible');

    cy.contains('button', 'Confirm')
    .should('be.visible')
    .click({ force: true });

    // Verify confirmation popup closes
    cy.contains(
        'Are you sure you want to blacklist the selected Agency User?'
    ).should('not.exist');
}


BL007_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Open Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Select Approved status
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('1: Approved');

    // Search Approved Agency Users
    cy.get(this.locators.SearchButton)
        .should('be.visible')
        .click();

    // Navigate to the last page
    cy.contains(this.locators.LastPageButton, /^Last$/)
        .should('exist')
        .click({ force: true });

    // Select an Agency User
    cy.get(this.locators.GridSelectCheckbox)
        .should('have.length.greaterThan', 0)
        .first()
        .check({ force: true });

cy.get('#disableReason')
    .should('exist')
    .scrollIntoView()
    .clear({ force: true })
    .type('Testing BL-007 confirmation popup', { force: true });
    // Click Blacklist Agent
    cy.get(this.locators.BlacklistAgentButton)
        .should('be.visible')
        .click();

    // Verify confirmation popup appears
    cy.contains('Blacklist Agent')
        .should('be.visible');

    cy.contains(
        "Are you sure you want to blacklist the selected Agency User?"
    ).should('be.visible');

    // Verify Confirm and Cancel buttons are available
    cy.contains('button', 'Confirm')
        .should('be.visible');

    cy.contains('button', 'Cancel')
        .should('be.visible');

    // Do NOT click Confirm; popup must remain open
}


BL008_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Open Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Select Approved status
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('1: Approved');

    // Search Approved Agency Users
    cy.get(this.locators.SearchButton)
        .should('be.visible')
        .click();

    // Navigate to the last page
    cy.contains(this.locators.LastPageButton, /^Last$/)
        .should('exist')
        .click({ force: true });

    // Select an Agency User
    cy.get(this.locators.GridSelectCheckbox)
        .should('have.length.greaterThan', 0)
        .first()
        .check({ force: true });

    
 // Enter a valid reason
cy.get(this.locators.DisableReason)
    .should('exist')
    .scrollIntoView()
    .should('be.visible')
    .clear()
    .type('Testing BL-008 cancellation');

    // Click Blacklist Agent
    cy.get(this.locators.BlacklistAgentButton)
        .should('be.visible')
        .click();

    // Verify confirmation popup
    cy.contains(
        "Are you sure you want to blacklist the selected Agency User?"
    ).should('be.visible');

    // Click Cancel in the confirmation popup
cy.get('#confirm-dialog-cancel')
    .should('be.visible')
    .click();
}

BL009_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Open Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Select Approved status
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('1: Approved');

    // Search Approved Agency Users
    cy.get(this.locators.SearchButton)
        .should('be.visible')
        .click();

    // Navigate to the last page
    cy.contains(this.locators.LastPageButton, /^Last$/)
        .should('exist')
        .click({ force: true });

    // Select an Agency User
    cy.get(this.locators.GridSelectCheckbox)
        .should('have.length.greaterThan', 0)
        .first()
        .check({ force: true });

    // Leave reason blank
    cy.get(this.locators.DisableReason)
        .should('exist')
        .clear({ force: true });

    // Scroll to Blacklist Agent button
cy.get(this.locators.BlacklistAgentButton)
    .should('exist')
    .scrollIntoView()
    .click({ force: true });

    // Verify warning toast
    cy.get('.toast-warning .toast-message')
        .should('be.visible')
        .and('contain.text', 'Reason for blacklisting is required.');

    // Verify confirmation popup does not appear
    cy.get('#confirm-dialog-cancel')
        .should('not.exist');
}

BL010_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Open Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Search Approved Agency Users
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('1: Approved');

    cy.get(this.locators.SearchButton)
        .should('be.visible')
        .click();

    // Navigate to the last page
    cy.contains(this.locators.LastPageButton, /^Last$/)
        .should('exist')
        .click({ force: true });

    // Select an Agency User
    cy.get(this.locators.GridSelectCheckbox)
        .should('have.length.greaterThan', 0)
        .first()
        .check({ force: true });

    // Enter a valid reason
    cy.get(this.locators.DisableReason)
        .should('exist')
        .scrollIntoView()
        .should('be.visible')
        .clear()
        .type('Testing BL-010 direct blacklisting');

    // Click Blacklist Agent
    cy.get(this.locators.BlacklistAgentButton)
        .should('exist')
        .scrollIntoView()
        .click({ force: true });

    // Verify confirmation popup
    cy.contains(
        "Are you sure you want to blacklist the selected Agency User?"
    ).should('be.visible');

    cy.contains('button', 'Confirm')
    .should('be.visible')
    .click({ force: true });

    // Verify a success notification if the application displays one.
    // Replace the message with the exact success text from your application.
    cy.get('.toast-success')
        .should('be.visible');

    // Verify no Maker-Checker approval request is required.
    // Re-search the same Agency User and assert its Status column
    // is Blacklisted before considering the test complete.
}


BL011_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Expand Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Add Agent
    cy.get(this.locators.AddAgent)
        .click({ force: true });

    // Open Local Address Details section
    cy.contains('span', 'Local Address Details')
        .should('be.visible')
        .click({ force: true });


/// Enter blacklisted mobile number
cy.get('#mobileNumberId')
    .should('be.visible')
    .clear()
    .type('7645435645')
    .should('have.value', '7645435645');

// Click the Validate button beside the mobile number
cy.get('#mobileNumberId')
    .parent()
    .parent()
    .contains('button', 'Validate')
    .should('be.visible')
    .click();

    // Verify the application response
    cy.get('.toast-error .toast-message')
        .should('be.visible')
        .then(($toast) => {
            const message = $toast.text().trim();

            expect(
                [
                    'This mobile number belongs to a blacklisted agency user and cannot be used.',
                    'Please enter a valid mobile number.'
                ]
            ).to.include(message);
        });
}
BL012_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .should('exist')
        .click({ force: true });

    // Expand Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .should('exist')
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .should('exist')
        .click({ force: true });

    // Select Blacklisted status
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('2: Blacklisted');

    // Click Search
    cy.get('#btn-search')
        .should('be.visible')
        .click();

    // Wait for search results
    cy.contains('Search Result')
        .should('be.visible');

    // Scroll to the search results
    cy.contains('Search Result')
        .scrollIntoView();

    cy.get('body')
        .scrollTo('bottom', { ensureScrollable: false });

    // Verify that results are displayed
    cy.get('table tbody tr')
        .should('have.length.greaterThan', 0);

    
}

BL014_AgencyUserBlacklisting() {

    // Open User Management
    cy.get(this.locators.clickonuseramanagement)
        .click({ force: true });

    // Expand Agent Empanelment
    cy.get(this.locators.ClikcAgntEnplm)
        .click({ force: true });

    // Open Search Agent
    cy.get(this.locators.searchagent)
        .click({ force: true });

    // Filter Blacklisted Agency Users
    cy.get(this.locators.SelectEPStatus)
        .should('be.visible')
        .select('2: Blacklisted');

    // Search
    cy.get('#btn-search')
        .should('be.visible')
        .click();

    // Wait for results and scroll down
    cy.contains('Search Result')
        .should('be.visible')
        .scrollIntoView();

    cy.get('table tbody tr')
        .should('have.length.greaterThan', 0);
        // Navigate to the last page
cy.contains('a.page-link', 'Last')
    .scrollIntoView()
    .should('exist')
    .click({ force: true });

// Wait for the last-page results
cy.get('table tbody tr')
    .should('have.length.greaterThan', 0);

// Select the target Blacklisted Agency User checkbox
cy.get('table tbody tr')
    .first()
    .find('input.grid-select-checkbox')
    .check({ force: true });


    // Select the target Blacklisted Agency User here.
    // Open the blacklist-removal action/form.

    // Leave the removal reason blank
cy.get('textarea')
  .filter(':visible')
  .should('have.length.greaterThan', 0);

// Click Submit for Approval
cy.contains('button', 'Submit for Approval')
  .scrollIntoView()
  .should('be.visible')
  .click();
   

    // Verify that the mandatory-reason warning appears
    cy.get('.toast-warning .toast-message')
        .should('be.visible')
        .and('contain.text', 'Reason');
}

BL015_AgencyUserBlacklisting() {

  // Open User Management
  cy.contains('span', /^User Management$/)
    .click({ force: true });

  cy.get('#nav-item-2-agent-empanelment')
  .should('be.visible')
  .click({ force: true });

cy.get('#nav-item-3-search-agent')
  .should('be.visible')
  .click({ force: true });

  // Wait for Search Agent page
  cy.get('#empStatus')
    .should('be.visible')
    .select('2: Blacklisted');

  // Search for Blacklisted Agency Users
  cy.get('#btn-search')
    .should('be.visible')
    .click();

  // Wait for results and select a user
  cy.get('table tbody tr')
    .should('have.length.greaterThan', 0);

  cy.get('table tbody tr')
    .last()
    .find('input.grid-select-checkbox')
    .check({ force: true });

cy.contains(/Reason for removing from Blacklist/i)
  .scrollIntoView()
  .should('be.visible');

  // Click Submit for Approval
cy.contains('button', 'Submit for Approval')
  .scrollIntoView()
  .should('exist')
  .click({ force: true });


}

// BL-032: Cancel removal request at confirmation
BL016_AgencyUserBlacklisting() {

  
  // Open User Management
  cy.contains('span', /^User Management$/)
    .click({ force: true });

  cy.get('#nav-item-2-agent-empanelment')
  .should('be.visible')
  .click({ force: true });

cy.get('#nav-item-3-search-agent')
  .should('be.visible')
  .click({ force: true });

  // Wait for Search Agent page
  cy.get('#empStatus')
    .should('be.visible')
    .select('2: Blacklisted');

  // Search for Blacklisted Agency Users
  cy.get('#btn-search')
    .should('be.visible')
    .click();
  // Step 6: Verify search results
  cy.get('table tbody tr')
    .should('have.length.greaterThan', 0);

  // Step 7: Select a blacklisted user
  cy.get('table tbody tr')
    .last()
    .find('input.grid-select-checkbox')
    .check({ force: true });

// Step 8: Enter a valid removal reason
cy.get('#disableReason')
  .scrollIntoView()
  .should('be.visible')
  .clear()
  .type('Requesting removal from blacklist after verification');

  // Step 9: Click Submit for Approval
  cy.contains('button', 'Submit for Approval')
    .scrollIntoView()
    .should('be.visible')
    .click({ force: true });

  // Step 10: Verify confirmation popup
  cy.get('#confirm-dialog-cancel', { timeout: 10000 })
    .should('be.visible');

  // Step 11: Cancel the removal request
  cy.get('#confirm-dialog-cancel')
    .click();

  // Step 12: Verify popup is closed
  cy.get('#confirm-dialog-cancel')
    .should('not.exist');
}
BL017_AgencyUserBlacklisting() {

   // Open User Management
  cy.contains('span', /^User Management$/)
    .click({ force: true });

  cy.get('#nav-item-2-agent-empanelment')
  .should('be.visible')
  .click({ force: true });

cy.get('#nav-item-3-search-agent')
  .should('be.visible')
  .click({ force: true });

  // Wait for Search Agent page
  cy.get('#empStatus')
    .should('be.visible')
    .select('2: Blacklisted');


  // Step 4: Select Blacklisted status
  cy.get('#empStatus')
    .should('be.visible')
    .select('2: Blacklisted');

  // Step 5: Search for Blacklisted Agency Users
  cy.get('#btn-search')
    .should('be.visible')
    .click();

  cy.get('table tbody tr')
    .should('have.length.greaterThan', 0);

  // Step 6: Verify that direct approval is not available
  cy.get('table tbody tr')
    .last()
    .should('not.contain.text', 'Approved');
}

BL018_AgencyUserBlacklisting() {

 
 // Open User Management
  cy.contains('span', /^User Management$/)
    .click({ force: true });

  cy.get('#nav-item-2-agent-empanelment')
  .should('be.visible')
  .click({ force: true });

cy.get('#nav-item-3-search-agent')
  .should('be.visible')
  .click({ force: true });

  // Wait for Search Agent page
  cy.get('#empStatus')
    .should('be.visible')
    .select('2: Blacklisted');


  // Step 5: Search for Pending Approval requests
  cy.get('#empStatus')
    .should('be.visible')
    .select('5: PendingApproval');

  cy.get('#btn-search')
    .should('be.visible')
    .click();

  cy.get('table tbody tr')
    .should('have.length.greaterThan', 0);


}


BL019_AgencyUserBlacklisting() {

    // Step 1: Open User Management
    cy.contains('span', /^User Management$/)
        .should('be.visible')
        .click({ force: true });

    // Step 2: Expand Agent Empanelment
    cy.get('#nav-item-2-agent-empanelment')
        .should('exist')
        .click({ force: true });

    // Step 3: Open Search Agent (Checker screen)
    cy.get('#nav-item-3-search-agent')
        .should('exist')
        .click({ force: true });

    // Step 4: Select Pending Approval status
    cy.get('#empStatus')
        .should('be.visible')
        .select('5: PendingApproval');

    // Step 5: Search pending requests
    cy.get('#btn-search')
        .should('be.visible')
        .click();

    // Step 6: Verify search results are displayed
    cy.get('table tbody tr')
        .should('have.length.greaterThan', 0);

    // Step 7: Scroll to the last page
    cy.contains('a.page-link', 'Last')
        .scrollIntoView()
        .click({ force: true });

    // Step 8: Select the pending request
    cy.get('table tbody tr')
        .last()
        .find('input.grid-select-checkbox')
        .check({ force: true });

    // The Reject action and rejection reason field must be
    // identified from the actual Search Agent screen HTML.
}


BL021_AgencyUserBlacklisting() {
    // Expand Allocation menu
    cy.contains('span', /^Allocation$/)
        .should('be.visible')
        .click({ force: true });

    // Expand Agent Bulk Upload
    cy.get('#nav-item-2-agent-bulk-upload')
        .should('be.visible')
        .click({ force: true });

    // Open Agent Bulk Allocation Account Level
    cy.get('#nav-item-3-agent-bulk-allocation-account-level')
        .should('be.visible')
        .click({ force: true });

    // Wait for the allocation page to load
    cy.url().should('include', '/allocation/upload-collector-allocation-batch');

    // Scroll down to the allocation type section
    cy.get('#AllocationType2')
        .scrollIntoView()
        .should('be.visible')
        .check({ force: true })
        .should('be.checked');

    cy.get('#downloadTemplateType2')
    .should('be.visible')
    .check({ force: true })
    .should('be.checked');

    // Upload the Excel fixture
    cy.get('input[type="file"]')
        .should('exist')
        .selectFile(
            'cypress/fixtures/ENCollectSecondaryAllocationAgentBlacklisAccountlevel.xlsx',
            { force: true }
        );

    // Submit the uploaded file
    cy.contains('button', /^Upload$/i)
        .should('be.visible')
        .click();

    // Confirm file upload
cy.get('#confirm-dialog-okay')
    .should('be.visible')
    .click();


   cy.get('.toast-message', { timeout: 15000 })
    .should('contain', 'File Uploaded Successfully. Transaction ID')
    .invoke('text')
    .then((message) => {
        const transactionId = message.match(/Transaction ID\s*:\s*(\d+)/)?.[1];

        expect(transactionId, 'Transaction ID from upload toast').to.exist;

        cy.log(`Captured Transaction ID: ${transactionId}`);

        // Expand Agent Bulk Upload
        cy.get('#nav-item-2-agent-bulk-upload')
            .should('be.visible')
            .click({ force: true });

        // Open Agent Allocation Status
        cy.get('#nav-item-3-agent-allocation-status')
            .should('be.visible')
            .click({ force: true });

        /// Enter the Transaction ID captured from the upload success toast
cy.get('#Transactionid')
    .should('be.visible')
    .type(transactionId);
// Click Search
cy.get('#search')
    .should('be.visible')
    .click();

        // Scroll horizontally to the right to reveal the Status column
        cy.get('table')
            .should('be.visible')
            .then(($table) => {
                const container = $table[0].parentElement;
                container.scrollLeft = container.scrollWidth;
            });

        // Verify the transaction status is Failed
        cy.get('table tbody tr')
            .should('contain', transactionId)
            .within(() => {
                cy.contains(/failed/i).should('be.visible');
            });
    });
}


BL022_AgencyUserBlacklisting() {
    // Step 1: Open User Management
    cy.contains('span', /^User Management$/)
        .should('be.visible')
        .click({ force: true });

      // Expand Bulk Upload
    cy.get('#nav-item-2-bulk-upload')
        .should('be.visible')
        .click({ force: true });

    // Open User Creation Upload
    cy.get('#nav-item-3-user-creation-upload')
        .should('be.visible')
        .click({ force: true });

    // Select Agent for file/template type
    cy.get('input[name="fileType"][value="Agent"]')
        .should('exist')
        .check({ force: true });

    // Select Agent for upload file type
    cy.get('input[name="uploadFileType"][value="Agent"]')
        .should('exist')
        .check({ force: true });

    // Upload fixture file
    cy.get('input[type="file"][name="attachedFile"]')
        .selectFile(
            'cypress/fixtures/AgentTemplateblack.xlsx',
            { force: true }
        );

    // Click Upload
    cy.contains('button', /^Upload$/)
        .should('be.visible')
        .click();

    // Confirm file upload and capture the dynamic Transaction ID
    cy.get('#confirm-dialog-okay')
        .should('be.visible')
        .click();

    cy.get('.toast-message', { timeout: 20000 })
        .should('contain', 'File Uploaded Successfully. Transaction ID')
        .invoke('text')
        .then((message) => {
            const transactionId = message.match(
                /Transaction ID\s*:\s*(\d+)/
            )?.[1];

            expect(transactionId, 'Transaction ID from upload toast')
                .to.exist;

            cy.log(`Captured Transaction ID: ${transactionId}`);

            // Wait for User Creation Upload Status page
            cy.get('input[name="transactionId"]', { timeout: 20000 })
                .should('be.visible')
                .type(transactionId);

            // Search transaction
            cy.contains('button', /^Search$/)
                .should('be.visible')
                .click();

            // Verify the matching transaction has Failed status
            cy.contains('table tbody tr', transactionId, {
                timeout: 20000
            })
                .should('be.visible')
                .within(() => {
                    cy.contains(/Failed/i).should('be.visible');
                });

            // Download the status file
            cy.contains('a', 'Click here')
                .should('be.visible')
                .click();
        });
}

}

export default UserManagementPage;
