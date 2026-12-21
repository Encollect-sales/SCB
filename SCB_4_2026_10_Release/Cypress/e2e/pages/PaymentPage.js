import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
import 'cypress-wait-until';


class PaymentPage {
    constructor(locators) {
        this.locators = locators;
    }

    CashDenomination01() {
       
// Expand Payments menu
cy.get('[title="Payments"]')
    .should('be.visible')
    .click({ force: true });

// Expand Receipts submenu
cy.contains('Receipts')
    .should('be.visible')
    .click({ force: true });

// Click Issue Receipt to Walk-in Customer
cy.get('#nav-item-3-issue-receipt-to-walk-in-customer')
    .should('be.visible')
    .click({ force: true });

    // Enter a unique Physical Receipt No
    const receiptNo = `CD${Date.now()}`;

   // Select Collector ID
cy.contains('label', 'Collector ID')
    .parent()
    .find('input[role="combobox"]')
    .click({ force: true })
    .type('21526', { force: true });

cy.contains('21526', { timeout: 10000 })
    .should('be.visible')
    .click({ force: true });

    // Enter Customer Account Number
cy.get('input[name="account_no"]')
    .should('be.visible')
    .clear()
    .type('2234');

// Select the matching account suggestion
cy.get('body').then(($body) => {
    const suggestions = $body.find('[role="option"]');

    if (suggestions.length > 0) {
        cy.get('[role="option"]')
            .filter(':visible')
            .first()
            .click({ force: true });
    } else {
        cy.log('No account suggestions appeared for 2234');
    }
});

    // Select a relationship option
    cy.get(this.locators.WCR_Relationship_with_customer)
        .should('be.visible')
        .then(($select) => {
            const options = [...$select[0].options]
                .filter(option => option.value && !option.disabled);

            expect(options.length, 'Available relationship options')
                .to.be.greaterThan(0);

            cy.wrap($select).select(options[0].value);
        });

    // Select Mode of Payment = Cash
cy.get('select[name="collectionMode"]')
    .should('be.visible')
    .select('1: CASH')
    .should('have.value', '1: CASH');

    // Scroll down to Cash Denomination Details
    cy.contains('Cash Denomination Details')
        .scrollIntoView()
        .should('be.visible');

    // Verify Cash Denomination grid headers
cy.contains('th', 'Denomination').should('exist');
cy.contains('th', 'Count').should('exist');
cy.contains('th', 'Amount').should('exist');

// Verify all denomination rows are displayed
['₹500', '₹200', '₹100', '₹50', '₹20', '₹10'].forEach((denomination) => {
    cy.contains('td', denomination).should('exist');
});

// Verify Others / Coins and Grand Total
cy.contains('td', 'Others / Coins').should('exist');
}


CashDenomination02() {
    // Expand Payments menu
    cy.contains('span', 'Payments')
        .should('be.visible')
        .click({ force: true });

    // Expand Receipts submenu
    cy.get(this.locators.Receipts)
        .should('be.visible')
        .click({ force: true });

    // Open Issue Receipt to Walk-in Customer
    cy.get(this.locators.Issue_Receipt_to_Walk_in_Customer)
        .should('be.visible')
        .click({ force: true });

    // Enter a unique Physical Receipt Number
    const receiptNo = `WEB002${Date.now()}`;

    cy.get(this.locators.Physical_Receipt_No)
        .should('be.visible')
        .type(receiptNo);

    // Select Collector ID 21526
cy.get('.ng-select-container input[role="combobox"]')
    .filter(':visible')
    .first()
    .click({ force: true })
    .type('21526');

cy.get('.ng-option')
    .filter(':visible')
    .contains('21526')
    .click({ force: true });

    // Enter Customer Account Number
    cy.get(this.locators.Customer_Account_Number)
        .should('be.visible')
        .type('2234');

    // Trigger account lookup by interacting with Customer Name
    cy.get(this.locators.Customer_Name)
        .should('be.visible')
        .click({ force: true });

    // Select a relationship
    cy.get(this.locators.Relationship_With_Customer)
        .should('be.visible')
        .select('2: Husband');

    // Select a non-cash payment mode
    cy.get(this.locators.Mode_Of_Payment)
        .should('be.visible')
        .select('2: CHEQUE');

    // Verify Cash Denomination grid is not displayed
    cy.contains('Cash Denomination Details')
        .should('not.exist');
}

CashDenomination03() {
    // Open Payments menu
    cy.contains('span', 'Payments')
        .should('be.visible')
        .click({ force: true });

    // Expand Receipts
    cy.get(this.locators.Receipts)
        .should('be.visible')
        .click({ force: true });

    // Open Issue Receipt to Walk-in Customer
    cy.get(this.locators.Issue_Receipt_to_Walk_in_Customer)
        .should('be.visible')
        .click({ force: true });

    // Enter a unique Physical Receipt Number
    const receiptNo = `WEB003${Date.now()}`;

    cy.get(this.locators.Physical_Receipt_No)
        .should('be.visible')
        .type(receiptNo);

    // Select Collector ID 21526
    cy.get('.ng-select-container input[role="combobox"]')
        .filter(':visible')
        .first()
        .click({ force: true })
        .type('21526');

    cy.get('.ng-option')
        .filter(':visible')
        .contains('21526')
        .click({ force: true });

    // Enter account number
    cy.get(this.locators.Customer_Account_Number)
        .should('be.visible')
        .type('2234');

    // Trigger account lookup
    cy.get(this.locators.Customer_Name)
        .should('be.visible')
        .click({ force: true });

    // Select relationship
    cy.get(this.locators.Relationship_With_Customer)
        .should('be.visible')
        .select('1: Herself/Himself');

    // Select Cash payment mode
    cy.get(this.locators.Mode_Of_Payment)
        .should('be.visible')
        .select('1: CASH');

    // Scroll down the receipt form to reveal Cash Denomination Details
cy.get('body').then(($body) => {
    const scrollable = [...$body.find('*')].filter((el) => {
        const style = window.getComputedStyle(el);
        return (
            el.scrollHeight > el.clientHeight &&
            ['auto', 'scroll'].includes(style.overflowY) &&
            el.clientHeight > 0
        );
    });

    cy.wrap(scrollable).each(($el) => {
        cy.wrap($el).scrollTo('bottom', { ensureScrollable: false });
    });
});
   // Verify Cash Denomination Details heading
cy.contains('h3', 'Cash Denomination Details')
    .should('exist')
    .scrollIntoView();

// Get only the Cash Denomination table
cy.get('table.enc-table-1')
    .filter((index, table) => {
        return Cypress.$(table).find('input[aria-label="Count of 500"]').length > 0;
    })
    .should('have.length', 1)
    .within(() => {
        // Verify the column headers
        cy.get('thead tr th')
            .should('have.length', 3)
            .then(($headers) => {
                expect($headers.eq(0).text().trim()).to.equal('Denomination');
                expect($headers.eq(1).text().trim()).to.equal('Count');
                expect($headers.eq(2).text().trim()).to.equal('Amount');
            });

        // Verify all applicable denominations
[
    '₹500',
    '₹200',
    '₹100',
    '₹50',
    '₹20',
    '₹10',
    'Others / Coins'
].forEach((denomination) => {
    cy.contains('td', denomination).should('exist');    
});
    });

}


CashDenomination04() {

    // Expand Payments menu
    cy.get('#nav-item-1-payments').click({ force: true });
    cy.wait(1000);

    // Expand Receipts menu
    cy.get('#nav-item-2-receipts').click({ force: true });
    cy.wait(1000);

    // Open Issue Receipt page
    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer')
        .click({ force: true });
    cy.wait(2000);

    // Enter Physical Receipt Number
    cy.get('input[name="physicalReceiptNumber"]')
        .type(`WEB004${Date.now()}`);
    cy.wait(1000);

    // Select Collector ID
    cy.get('.ng-select input[role="combobox"]').first()
        .type('21526');
    cy.wait(1000);
    cy.contains('.ng-option', '21526').click({ force: true });
    cy.wait(1000);

    // Enter Customer Account Number
    cy.get('input[name="account_no"]').type('2234');
    cy.wait(2000);

    // Select Relationship With Customer
    cy.get('select[name="relationship_with_customer"]')
        .select('1: Herself/Himself');
    cy.wait(1000);

    // Select Cash payment mode
    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(2000);

    // Scroll to denomination grid
    cy.contains('h3', 'Cash Denomination Details')
        .scrollIntoView();
    cy.wait(1000);

    // Verify all denomination count fields are editable
    const denominationFields = [
        this.locators.Denomination_Count_500,
        this.locators.Denomination_Count_200,
        this.locators.Denomination_Count_100,
        this.locators.Denomination_Count_50,
        this.locators.Denomination_Count_20,
        this.locators.Denomination_Count_10
    ];

    denominationFields.forEach(field => {
        cy.get(field)
            .should('be.visible')
            .and('be.enabled');
    });
}


CashDenomination05() {

    // Expand Payments menu
    cy.get('#nav-item-1-payments').click({ force: true });
    cy.wait(1000);

    // Expand Receipts menu
    cy.get('#nav-item-2-receipts').click({ force: true });
    cy.wait(1000);

    // Open Issue Receipt page
    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer')
        .click({ force: true });
    cy.wait(2000);

    // Enter Physical Receipt Number
    cy.get('input[name="physicalReceiptNumber"]')
        .type(`WEB005${Date.now()}`);
    cy.wait(1000);

    // Select Collector ID
    cy.get('.ng-select input[role="combobox"]').first()
        .type('21526');
    cy.wait(1000);

    cy.contains('.ng-option', '21526')
        .click({ force: true });
    cy.wait(1000);

    // Enter Customer Account Number
    cy.get('input[name="account_no"]').type('2234');
    cy.wait(2000);

    // Select Relationship With Customer
    cy.get('select[name="relationship_with_customer"]')
        .select('1: Herself/Himself');
    cy.wait(1000);

    // Select Cash payment mode
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');
    cy.wait(2000);

    // Scroll to Cash Denomination grid
    cy.contains('h3', 'Cash Denomination Details')
        .scrollIntoView();
    cy.wait(1000);

    // Verify initial count values
    const fields = [
        this.locators.Denomination_Count_500,
        this.locators.Denomination_Count_200,
        this.locators.Denomination_Count_100,
        this.locators.Denomination_Count_50,
        this.locators.Denomination_Count_20,
        this.locators.Denomination_Count_10
    ];

    fields.forEach(field => {
        cy.get(field)
            .should('be.visible')
            .and('have.attr', 'placeholder', '0')
            .and('have.value', '');
    });
}


CashDenomination06() {
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    cy.get(this.locators.Physical_Receipt_No).clear().type('100006');
    cy.wait(1000);

    // Complete the remaining mandatory receipt fields here.

    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1000);

    cy.get('input[aria-label="Count of 500"]').clear().type('2');
    cy.wait(500);

    cy.get('input[aria-label="Count of 200"]').clear().type('3');
    cy.wait(500);

    cy.get('input[aria-label="Count of 100"]').clear().type('4');
    cy.wait(500);

    cy.get('input[aria-label="Count of 50"]').clear().type('5');
    cy.wait(500);

    cy.get('input[aria-label="Count of 20"]').clear().type('6');
    cy.wait(500);

    cy.get('input[aria-label="Count of 10"]').clear().type('7');
    cy.wait(1000);

    // Verify denomination amounts
    cy.get('input[aria-label="Count of 500"]').closest('tr')
        .find('td').eq(2).should('contain', '1,000');

    cy.get('input[aria-label="Count of 200"]').closest('tr')
        .find('td').eq(2).should('contain', '600');

    cy.get('input[aria-label="Count of 100"]').closest('tr')
        .find('td').eq(2).should('contain', '400');

    cy.get('input[aria-label="Count of 50"]').closest('tr')
        .find('td').eq(2).should('contain', '250');

    cy.get('input[aria-label="Count of 20"]').closest('tr')
        .find('td').eq(2).should('contain', '120');

    cy.get('input[aria-label="Count of 10"]').closest('tr')
        .find('td').eq(2).should('contain', '70');

    cy.wait(1000);

    // Verify Grand Total
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table).find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '2,440');
}
CashDenomination07() {
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter mandatory receipt details here.

    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1000);

    // Enter counts for multiple denominations
    cy.get('input[aria-label="Count of 500"]').clear().type('2');
    cy.wait(500);

    cy.get('input[aria-label="Count of 200"]').clear().type('3');
    cy.wait(500);

    cy.get('input[aria-label="Count of 100"]').clear().type('4');
    cy.wait(1000);

    // Verify each denomination amount independently
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr').find('td').eq(2)
        .should('contain', '1,000');

    cy.wait(500);

    cy.get('input[aria-label="Count of 200"]')
        .closest('tr').find('td').eq(2)
        .should('contain', '600');

    cy.wait(500);

    cy.get('input[aria-label="Count of 100"]')
        .closest('tr').find('td').eq(2)
        .should('contain', '400');
}

CashDenomination08() {
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter mandatory receipt details here.

    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1000);

    // Enter counts for multiple denominations
    cy.get('input[aria-label="Count of 500"]').clear().type('2');
    cy.wait(500);

    cy.get('input[aria-label="Count of 200"]').clear().type('3');
    cy.wait(500);

    cy.get('input[aria-label="Count of 100"]').clear().type('4');
    cy.wait(500);

    cy.get('input[aria-label="Count of 50"]').clear().type('5');
    cy.wait(500);

    cy.get('input[aria-label="Count of 20"]').clear().type('6');
    cy.wait(500);

    cy.get('input[aria-label="Count of 10"]').clear().type('7');
    cy.wait(1000);

    // Verify Grand Total
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table).find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '2,440');
}

CashDenomination09() {
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter mandatory receipt details here.

    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1000);

    // Enter initial denomination counts
    cy.get('input[aria-label="Count of 500"]').clear().type('2');
    cy.wait(500);

    cy.get('input[aria-label="Count of 200"]').clear().type('3');
    cy.wait(500);

    cy.get('input[aria-label="Count of 100"]').clear().type('4');
    cy.wait(1000);

    // Verify initial amount for ₹500
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .should('contain', '1,000');

    // Change ₹500 count from 2 to 4
    cy.get('input[aria-label="Count of 500"]').clear().type('4');
    cy.wait(1000);

    // Verify recalculated ₹500 amount
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .should('contain', '2,000');

    // Verify recalculated Grand Total: 2000 + 600 + 400 = 3000
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table).find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '3,000');
}

CashDenomination10() {
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter mandatory receipt details here.

    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1000);

    // Enter denomination counts
    cy.get('input[aria-label="Count of 500"]').clear().type('2');
    cy.wait(500);

    cy.get('input[aria-label="Count of 200"]').clear().type('3');
    cy.wait(500);

    cy.get('input[aria-label="Count of 100"]').clear().type('4');
    cy.wait(1000);

    // Verify total before reset
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table).find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '2,000');

   /// Click Reset button
cy.get(this.locators.Denomination_Reset_Button)
    .scrollIntoView()
    .should('be.visible')
    .click();

cy.wait(1000);

// Click Reset button
cy.get(this.locators.Denomination_Reset_Button)
    .scrollIntoView()
    .should('be.visible')
    .click();

cy.wait(1000);

// Start the receipt form again after Reset
// Re-enter all mandatory receipt details here
// Use the next receipt number only if the previous receipt was successfully saved.

// Select Mode of Payment as CASH again
cy.get('select[name="collectionMode"]').select('1: CASH');

cy.wait(1000);

// Scroll to Cash Denomination grid
cy.get('input[aria-label="Count of 500"]')
    .scrollIntoView();

cy.wait(1000);

// Verify denomination counts are reset
cy.get('input[aria-label="Count of 500"]').should('have.value', '');
cy.get('input[aria-label="Count of 200"]').should('have.value', '');
cy.get('input[aria-label="Count of 100"]').should('have.value', '');
cy.get('input[aria-label="Count of 50"]').should('have.value', '');
cy.get('input[aria-label="Count of 20"]').should('have.value', '');
cy.get('input[aria-label="Count of 10"]').should('have.value', '');

cy.wait(1000);

// Verify Grand Total is reset
cy.get('table.enc-table-1')
    .filter((index, table) =>
        Cypress.$(table).find('input[aria-label="Count of 500"]').length > 0
    )
    .find('tfoot tr.total th.text-end')
    .should('contain', '0.00');
}

CashDenomination11() {
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter mandatory receipt details here.

    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1000);

    // Keep all denomination counts at zero
    cy.get('input[aria-label="Count of 500"]').should('have.value', '');
    cy.get('input[aria-label="Count of 200"]').should('have.value', '');
    cy.get('input[aria-label="Count of 100"]').should('have.value', '');
    cy.get('input[aria-label="Count of 50"]').should('have.value', '');
    cy.get('input[aria-label="Count of 20"]').should('have.value', '');
    cy.get('input[aria-label="Count of 10"]').should('have.value', '');

    // Enter random amount in Others / Coins
    cy.get(this.locators.Denomination_Amount_Others)
        .clear()
        .type('100');

    cy.wait(1000);

    // Verify Grand Total
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table).find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '100.00');

    // Click Submit Payment
    cy.get(this.locators.Submit_Payment_Button)
        .scrollIntoView()
        .should('be.visible')
        .click();

    cy.wait(2000);

    // Verify submission is blocked
    cy.url().should('include', '/payments/Walkin-customer-receipt');
}

CashDenomination12() {
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter mandatory receipt details here.

    // Select CASH
    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1000);

    // Enter cash denomination counts
    cy.get('input[aria-label="Count of 500"]').clear().type('2');
    cy.wait(500);

    cy.get('input[aria-label="Count of 200"]').clear().type('3');
    cy.wait(1000);

    // Verify Cash Denomination grid is displayed
    cy.contains('h3', 'Cash Denomination Details')
        .should('exist');

    // Switch payment mode to CHEQUE
    cy.get('select[name="collectionMode"]').select('2: CHEQUE');
    cy.wait(1500);

    // Verify Cash Denomination grid is hidden
    cy.contains('h3', 'Cash Denomination Details')
        .should('not.exist');

    // Verify denomination fields are not displayed
    cy.get('input[aria-label="Count of 500"]')
        .should('not.exist');

    cy.get('input[aria-label="Count of 200"]')
        .should('not.exist');
}
CashDenomination13() {
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter mandatory receipt details here.

    // Select CASH
    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1000);

    // Enter denomination counts
    cy.get('input[aria-label="Count of 500"]').clear().type('2');
    cy.wait(500);

    cy.get('input[aria-label="Count of 200"]').clear().type('3');
    cy.wait(1000);

    // Verify grid is displayed
    cy.contains('h3', 'Cash Denomination Details')
        .should('exist');

    // Switch to CHEQUE
    cy.get('select[name="collectionMode"]').select('2: CHEQUE');
    cy.wait(1000);

    // Verify grid is hidden
    cy.contains('h3', 'Cash Denomination Details')
        .should('not.exist');

    // Switch back to CASH
    cy.get('select[name="collectionMode"]').select('1: CASH');
    cy.wait(1500);

    // Verify grid is displayed again
    cy.contains('h3', 'Cash Denomination Details')
        .should('exist');

    // Scroll to denomination grid
cy.get('input[aria-label="Count of 500"]')
    .scrollIntoView({ duration: 1000 });

cy.wait(1000);

// Verify denomination fields are available
cy.get('input[aria-label="Count of 500"]')
    .should('be.visible');

cy.get('input[aria-label="Count of 200"]')
    .should('be.visible');

cy.wait(1000);

    /// Verify denomination values are retained after switching back to CASH
cy.get('input[aria-label="Count of 500"]')
    .should('have.value', '2');

cy.get('input[aria-label="Count of 200"]')
    .should('have.value', '3');

cy.get('input[aria-label="Count of 100"]')
    .should('have.value', '');

cy.get('input[aria-label="Count of 50"]')
    .should('have.value', '');

cy.get('input[aria-label="Count of 20"]')
    .should('have.value', '');

cy.get('input[aria-label="Count of 10"]')
    .should('have.value', '');

cy.wait(1000);

// Verify Grand Total
cy.get('table.enc-table-1')
    .filter((index, table) =>
        Cypress.$(table).find('input[aria-label="Count of 500"]').length > 0
    )
    .find('tfoot tr.total th.text-end')
    .should('contain', '1,600.00');
}

CashDenomination14() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter Physical Receipt Number
    cy.get(this.locators.Physical_Receipt_No)
        .clear()
        .type('100014');

    cy.wait(1000);

    // Select Collector ID
    cy.get(this.locators.Collector_ID)
        .filter(':visible')
        .first()
        .type('21526');

    cy.wait(1000);

    cy.contains('.ng-option', '21526')
        .click({ force: true });

    cy.wait(1000);

    // Enter Customer Account Number
    cy.get(this.locators.Customer_Account_No)
        .clear()
        .type('2234');

    cy.wait(1000);

    // Select Relationship With Customer
    cy.get(this.locators.Relationship_With_Customer)
        .select('1: Herself/Himself');

    cy.wait(1000);

    // Select first Mobile Number option
    cy.get(this.locators.Mobile_No)
        .select('9960075360');

    cy.wait(1000);

    // Enter EMI Overdue Amount ₹500
    cy.get(this.locators.Receipt_EMI_Overdue)
        .clear()
        .type('500');

    cy.wait(500);

    // Keep Bounce Charges ₹0
    cy.get(this.locators.Receipt_Bounce_Charges)
        .clear()
        .type('0');

    cy.wait(1000);

    // Verify Receipt Total Amount
    cy.get(this.locators.Receipt_Total_Amount)
        .filter(':visible')
        .should('have.value', '500.00');

    cy.wait(1000);

    // Select CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    cy.wait(1000);

    // Enter ₹500 denomination count
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('1');

    cy.wait(1000);

    // Verify ₹500 denomination amount
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td')
        .eq(2)
        .should('contain', '500.00');

    // Verify Cash Denomination Grand Total
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '500.00');

    cy.wait(1000);

   
    // Scroll back to Amount Description section
cy.get(this.locators.Receipt_EMI_Overdue)
    .scrollIntoView({ duration: 1000 });

cy.wait(1000);

// Verify Receipt Total Amount
cy.get('input.form-control:disabled')
    .filter(':visible')
    .should('have.value', '500.00');

    cy.wait(1000);

    /// Submit Payment
cy.get(this.locators.Submit_Payment_Button)
    .scrollIntoView()
    .should('be.visible')
    .click();

cy.wait(1000);

// Confirm Physical Receipt Upload
cy.get('#confirm-dialog-okay')
    .should('be.visible')
    .click();

cy.wait(2000);
}

CashDenomination15() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter Physical Receipt Number
    cy.get(this.locators.Physical_Receipt_No)
        .clear()
        .type('100015');

    cy.wait(1000);

    // Select Collector ID
    cy.get(this.locators.Collector_ID)
        .filter(':visible')
        .first()
        .type('21526');

    cy.wait(1000);

    cy.contains('.ng-option', '21526')
        .click({ force: true });

    cy.wait(1000);

    // Enter Customer Account Number
    cy.get(this.locators.Customer_Account_No)
        .clear()
        .type('2234');

    cy.wait(1000);

    // Select Relationship With Customer
    cy.get(this.locators.Relationship_With_Customer)
        .select('1: Herself/Himself');

    cy.wait(1000);
    // Select CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    // Select Mobile Number
    cy.get(this.locators.Mobile_No)
        .select('9960075360');

    cy.wait(1000);

    // Enter Receipt Amount ₹500
    cy.get(this.locators.Receipt_EMI_Overdue)
        .clear()
        .type('500');

    cy.wait(1000);
 cy.get(this.locators.Receipt_Bounce_Charges)
        .clear()
        .type('1');

    cy.wait(1000);

    // Enter denomination total ₹1000
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('2');

    cy.wait(1000);

    // Verify denomination amount
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .should('contain', '1,000.00');

    // Verify Grand Total ₹1000
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '1,000.00');

    cy.wait(1000);

    // Submit Payment
    cy.get(this.locators.Submit_Payment_Button)
        .scrollIntoView()
        .should('be.visible')
        .click();

    cy.wait(1000);

    // Verify warning toast
    cy.get(this.locators.Denomination_Toast_Message)
        .should('be.visible')
        .and('contain.text',
            'Total denomination amount must be equal to the receipt amount.');

}

CashDenomination16() {

    
    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter Physical Receipt Number
    cy.get(this.locators.Physical_Receipt_No)
        .clear()
        .type('100015');

    cy.wait(1000);

    // Select Collector ID
    cy.get(this.locators.Collector_ID)
        .filter(':visible')
        .first()
        .type('21526');

    cy.wait(1000);

    cy.contains('.ng-option', '21526')
        .click({ force: true });

    cy.wait(1000);

    // Enter Customer Account Number
    cy.get(this.locators.Customer_Account_No)
        .clear()
        .type('2234');

    cy.wait(1000);

    // Select Relationship With Customer
    cy.get(this.locators.Relationship_With_Customer)
        .select('1: Herself/Himself');

    cy.wait(1000);
    // Select CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    // Select Mobile Number
    cy.get(this.locators.Mobile_No)
        .select('9960075360');

    cy.wait(1000);

    // Enter Receipt Amount ₹500
    cy.get(this.locators.Receipt_EMI_Overdue)
        .clear()
        .type('500');

    cy.wait(1000);
 cy.get(this.locators.Receipt_Bounce_Charges)
        .clear()
        .type('1');

    cy.wait(1000);

    // Enter denomination total ₹1000
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('2');

    cy.wait(1000);

    // Verify denomination amount
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .should('contain', '1,000.00');

    // Verify Grand Total ₹1000
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '1,000.00');

    cy.wait(1000);

    // Submit Payment
    cy.get(this.locators.Submit_Payment_Button)
        .scrollIntoView()
        .should('be.visible')
        .click();

    cy.wait(1000);

    // Verify warning toast
    cy.get(this.locators.Denomination_Toast_Message)
        .should('be.visible')
        .and('contain.text',
            'Total denomination amount must be equal to the receipt amount.');
}

CashDenomination17() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter Physical Receipt Number
    cy.get(this.locators.Physical_Receipt_No)
        .clear()
        .type('100017');

    cy.wait(1000);

    // Select Collector ID
    cy.get(this.locators.Collector_ID)
        .filter(':visible')
        .first()
        .type('21526');

    cy.wait(1000);

    cy.contains('.ng-option', '21526')
        .click({ force: true });

    cy.wait(1000);

    // Enter Customer Account Number
    cy.get(this.locators.Customer_Account_No)
        .clear()
        .type('2234');

    cy.wait(1000);

    // Select Relationship With Customer
    cy.get(this.locators.Relationship_With_Customer)
        .select('1: Herself/Himself');

    cy.wait(1000);
    // Select Mode of Payment as CASH
cy.get('select[name="collectionMode"]')
    .select('1: CASH');

cy.wait(1000);

    // Select Mobile Number
    cy.get(this.locators.Mobile_No)
        .select('9960075360');

    cy.wait(1000);

    // Keep Receipt Amount at zero
    cy.get(this.locators.Receipt_EMI_Overdue)
        .clear()
        .type('0')
        .blur();

    cy.wait(1000);

    // Verify Grand Total is zero
cy.get('table.enc-table-1')
    .filter((index, table) =>
        Cypress.$(table)
            .find('input[aria-label="Count of 500"]').length > 0
    )
    .find('tfoot tr.total th.text-end')
    .should('contain', '0.00');

    

    cy.wait(1000);

    // Keep all denomination counts at zero
    cy.get('input[aria-label="Count of 500"]').should('have.value', '');
    cy.get('input[aria-label="Count of 200"]').should('have.value', '');
    cy.get('input[aria-label="Count of 100"]').should('have.value', '');
    cy.get('input[aria-label="Count of 50"]').should('have.value', '');
    cy.get('input[aria-label="Count of 20"]').should('have.value', '');
    cy.get('input[aria-label="Count of 10"]').should('have.value', '');

    cy.wait(1000);

    // Verify Grand Total is zero
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '0.00');

    cy.wait(1000);

    // Submit Payment
    cy.get(this.locators.Submit_Payment_Button)
        .scrollIntoView()
        .should('be.visible')
        .click();

    cy.wait(1500);

    // Verify denomination mismatch warning is NOT displayed
    cy.get(this.locators.Denomination_Toast_Message)
        .should('not.contain.text',
            'Total denomination amount must be equal to the receipt amount.');
}

CashDenomination18() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter Physical Receipt Number
    cy.get(this.locators.Physical_Receipt_No)
        .clear()
        .type('100018');

    cy.wait(1000);

    // Select Collector ID
    cy.get(this.locators.Collector_ID)
        .filter(':visible')
        .first()
        .type('21526');

    cy.wait(1000);

    cy.contains('.ng-option', '21526')
        .click({ force: true });

    cy.wait(1000);

    // Enter Customer Account Number
    cy.get(this.locators.Customer_Account_No)
        .clear()
        .type('2234');

    cy.wait(1000);

    // Select Relationship With Customer
    cy.get(this.locators.Relationship_With_Customer)
        .select('1: Herself/Himself');

    cy.wait(1000);

    // Select Mobile Number
    cy.get(this.locators.Mobile_No)
        .select('9960075360');

    cy.wait(1000);

    // Enter Receipt Amount ₹1000
    cy.get(this.locators.Receipt_EMI_Overdue)
        .clear()
        .type('1000')
        .blur();

    cy.wait(1500);

    // Select Mode of Payment CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    cy.wait(1000);

    // Enter denomination counts: ₹500 x 2 = ₹1000
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('2');

    cy.wait(1000);

    // Verify denomination amount
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .should('contain', '1,000.00');

    // Verify Grand Total ₹1000
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '1,000.00');

    cy.wait(1000);

    // Submit Payment
    cy.get(this.locators.Submit_Payment_Button)
        .scrollIntoView()
        .should('be.visible')
        .click();

    cy.wait(1000);

    // Confirm submission
    cy.get('#confirm-dialog-okay')
        .should('be.visible')
        .click();

    cy.wait(2000);
}

CashDenomination19() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Enter Physical Receipt Number
    cy.get(this.locators.Physical_Receipt_No)
        .clear()
        .type('100019');

    cy.wait(1000);

    // Select Collector ID
    cy.get(this.locators.Collector_ID)
        .filter(':visible')
        .first()
        .type('21526');

    cy.wait(1000);

    cy.contains('.ng-option', '21526')
        .click({ force: true });

    cy.wait(1000);

    // Enter Customer Account Number
    cy.get(this.locators.Customer_Account_No)
        .clear()
        .type('2234');

    cy.wait(1000);

    // Select Relationship With Customer
    cy.get(this.locators.Relationship_With_Customer)
        .select('1: Herself/Himself');

    cy.wait(1000);

    // Select Mobile Number
    cy.get(this.locators.Mobile_No)
        .select('9960075360');

    cy.wait(1000);

    // Enter Receipt Amount ₹500
    cy.get(this.locators.Receipt_EMI_Overdue)
        .clear()
        .type('500')
        .blur();

    cy.wait(1500);

    // Select Mode of Payment CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    cy.wait(1000);

    // Enter ₹500 denomination count
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('1');

    cy.wait(1000);

    // Enter Others / Coins amount ₹1
    cy.get('input[aria-label="Amount of Others / Coins"]')
        .clear()
        .type('1');

    cy.wait(1000);

    // Verify ₹500 denomination amount
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .should('contain', '500.00');

    // Verify Grand Total ₹501
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '501.00');

    cy.wait(1000);

    // Submit Payment
    cy.get(this.locators.Submit_Payment_Button)
        .scrollIntoView()
        .should('be.visible')
        .click();

    cy.wait(1000);

    // Verify mismatch warning
    cy.get(this.locators.Denomination_Toast_Message)
        .should('be.visible')
        .and('contain.text',
            'Total denomination amount must be equal to the receipt amount.');
}

CashDenomination25() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Select Mode of Payment as CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    cy.wait(1000);

    // Scroll to denomination grid
    cy.get('input[aria-label="Count of 500"]')
        .scrollIntoView()
        .should('exist');

    cy.wait(1000);

    // Enter negative count
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('-1');

    cy.wait(1000);

    // Verify negative count is rejected or prevented
    cy.get('input[aria-label="Count of 500"]')
        .invoke('val')
        .then(value => {

            if (value === '' || value === '0') {

                cy.log('PASS: Negative count was prevented');

            } else {

                expect(
                    Number(value),
                    'Negative count must not be accepted'
                ).to.be.at.least(0);

            }

        });

    cy.wait(1000);

    // Verify Grand Total is not negative
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .invoke('text')
        .then(text => {

            const total = Number(
                text.replace(/[₹,\s]/g, '')
            );

            expect(total).to.be.at.least(0);

        });

}


CashDenomination26() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Select Mode of Payment as CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    cy.wait(1000);

    // Scroll to denomination grid
    cy.get('input[aria-label="Count of 500"]')
        .scrollIntoView()
        .should('exist');

    cy.wait(1000);

    // Enter fractional denomination count
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('1.5');

    cy.wait(1000);

    // Verify fractional count is not accepted
    cy.get('input[aria-label="Count of 500"]')
        .invoke('val')
        .then(value => {

            expect(
                value,
                'Fractional denomination count must not be accepted'
            ).not.to.equal('1.5');

            if (value !== '') {
                expect(Number(value) % 1)
                    .to.equal(0);
            }

        });

    cy.wait(1000);
}

CashDenomination27() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Select Mode of Payment as CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    cy.wait(1000);

    // Scroll to denomination grid
    cy.get('input[aria-label="Count of 500"]')
        .scrollIntoView();

    cy.wait(1000);

    // Enter alphabetic and special characters
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('abc@#$');

    cy.wait(1000);

    // Verify invalid characters are rejected
    cy.get('input[aria-label="Count of 500"]')
        .invoke('val')
        .then(value => {

            expect(
                value,
                'Alphabetic and special characters must be rejected'
            ).not.to.equal('abc@#$');

            if (value !== '') {
                expect(value).to.match(/^\d+$/);
            }

        });

    cy.wait(1000);

    // Enter valid count to verify calculations remain correct
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('2');

    cy.wait(1000);

    // Verify denomination amount
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .should('contain', '1,000');

    // Verify Grand Total
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '1,000');
}

CashDenomination30() {

    // Open Issue Receipt page
    cy.contains('span', 'Payments').click();
    cy.wait(1000);

    cy.get('#nav-item-2-receipts').click();
    cy.wait(1000);

    cy.get('#nav-item-3-issue-receipt-to-walk-in-customer').click();
    cy.wait(2000);

    // Select Mode of Payment as CASH
    cy.get('select[name="collectionMode"]')
        .select('1: CASH');

    cy.wait(1000);

    // Scroll to denomination grid
    cy.get('input[aria-label="Count of 500"]')
        .scrollIntoView();

    cy.wait(1000);

    // Enter denomination count
    cy.get('input[aria-label="Count of 500"]')
        .clear()
        .type('2');

    cy.wait(1000);

    // Verify calculated denomination amount
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .should('contain', '1,000');

    // Verify calculated amount is not an editable input
    cy.get('input[aria-label="Count of 500"]')
        .closest('tr')
        .find('td').eq(2)
        .find('input')
        .should('not.exist');

    cy.wait(1000);

    // Verify Grand Total is calculated correctly
    cy.get('table.enc-table-1')
        .filter((index, table) =>
            Cypress.$(table)
                .find('input[aria-label="Count of 500"]').length > 0
        )
        .find('tfoot tr.total th.text-end')
        .should('contain', '1,000');
}


}

export default PaymentPage;
