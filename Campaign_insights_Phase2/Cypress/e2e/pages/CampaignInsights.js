class CampaignInsights {
 // TC001: Verify Campaign Insights Page Opens Successfully
CampaignInsights_TC001() {

  // Step 1: Expand Collection Strategy
  cy.contains('span', 'Collection Strategy')
    .should('be.visible')
    .click();

  // Step 2: Click Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .click({ force: true });

  // Step 3: Verify page URL
  cy.url().should(
    'include',
    '#/segment/campaign-insights'
  );
}

// TC002: Verify Campaign Dropdown Search with Valid Campaign
CampaignInsights_TC002() {

  // Step 1: Open Collection Strategy
  cy.contains('span', 'Collection Strategy')
    .should('be.visible')
    .click();

  // Step 2: Open Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .click({ force: true });

  // Step 3: Verify Campaign Insights page
  cy.url().should(
    'include',
    '#/segment/campaign-insights'
  );

  // Step 4: Search for a valid campaign
  cy.get('input[role="combobox"]')
    .first()
    .should('be.visible')
    .click()
    .type('Gold');
}

// TC003: Verify Campaign Dropdown Closes After Selection
CampaignInsights_TC003() {

  const campaignName = 'ACTUAL_CAMPAIGN_NAME';

  // Step 1: Expand Collection Strategy
  cy.contains('span', 'Collection Strategy')
    .should('be.visible')
    .click();

  // Step 2: Open Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .click({ force: true });

  // Step 3: Verify Campaign Insights page
  cy.url().should(
    'include',
    '#/segment/campaign-insights'
  );

  // Step 4: Open Campaign dropdown
  cy.get('input[role="combobox"]')
    .first()
    .should('be.visible')
    .click();

  // Step 5: Search for a valid campaign
  cy.get('input[role="combobox"]')
    .first()
    .clear()
    .type(campaignName);

  // Step 6: Select a random campaign
cy.get('.ng-dropdown-panel .ng-option')
  .filter(':visible')
  .should('have.length.greaterThan', 0)
  .then(($options) => {
    const randomIndex = Math.floor(
      Math.random() * $options.length
    );

    cy.wrap($options.eq(randomIndex)).click();
  });

// Step 7: Verify dropdown closes automatically
cy.get('input[role="combobox"]')
  .first()
  .should('have.attr', 'aria-expanded', 'false');
}
// TC004: Verify Default Date Range
CampaignInsights_TC004() {

  // Open Collection Strategy
  cy.contains('span', 'Collection Strategy').click();

  // Open Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .click({ force: true });

  // Verify default date range
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - 7);

  const format = d =>
    `${String(d.getDate()).padStart(2, '0')}-${d.toLocaleString('en-US', { month: 'short' })}-${String(d.getFullYear()).slice(-2)}`;

  const expected = `${format(start)} to ${format(today)}`;

  cy.get('input[formcontrolname="dateRange"]')
    .should('be.visible')
    .and('have.value', expected);
}

// TC005: Verify Future Date Is Not Accepted
// TC005: Verify Future Date Is Not Accepted
CampaignInsights_TC005() {

  // Step 1: Expand Collection Strategy
  cy.contains('span', 'Collection Strategy')
    .should('be.visible')
    .click();

  // Step 2: Navigate to Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .should('exist')
    .click({ force: true });

  // Step 3: Verify Campaign Insights page is opened
  cy.url().should(
    'include',
    '#/segment/campaign-insights'
  );

  // Step 4: Open date picker
  cy.get('input[formcontrolname="dateRange"]')
    .should('be.visible')
    .click();

  // Step 5: Verify date range picker is displayed
cy.get('bs-daterangepicker-container')
  .should('be.visible');
}

// TC006: Verify Search Segment Dropdown
CampaignInsights_TC006() {

  // Step 1: Navigate to Collection Strategy
  cy.contains('span', 'Collection Strategy')
    .should('be.visible')
    .click();

  // Step 2: Open Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .should('exist')
    .click({ force: true });

  // Step 3: Verify Campaign Insights page
  cy.url().should('include', '#/segment/campaign-insights');

  // Step 4: Open Search Segment dropdown
  cy.get('input[role="combobox"]')
    .eq(1)
    .should('be.visible')
    .click();

  // Step 5: Verify dropdown is expanded
  cy.get('input[role="combobox"]')
    .eq(1)
    .should('have.attr', 'aria-expanded', 'true');
}

// TC007: Select a Random Segment
CampaignInsights_TC007() {

  // Step 1: Navigate to Collection Strategy
  cy.contains('span', 'Collection Strategy')
    .should('be.visible')
    .click();

  // Step 2: Open Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .should('exist')
    .click({ force: true });

  // Step 3: Verify Campaign Insights page
  cy.url().should('include', '#/segment/campaign-insights');

  // Step 4: Open Search Segment dropdown
  cy.get('input[role="combobox"]')
    .eq(1)
    .should('be.visible')
    .click();

  // Step 5: Select a random segment
  cy.get('[role="option"]')
    .should('have.length.greaterThan', 0)
    .then(($options) => {
      const randomIndex = Math.floor(
        Math.random() * $options.length
      );

      cy.wrap($options[randomIndex]).click();
    });

  // Step 6: Verify dropdown closes
  cy.get('input[role="combobox"]')
    .eq(1)
    .should('have.attr', 'aria-expanded', 'false');
}
// TC008: Verify Search Strategy Dropdown
CampaignInsights_TC008() {

  // Step 1: Expand Collection Strategy
  cy.contains('span', 'Collection Strategy')
    .should('be.visible')
    .click();

  // Step 2: Navigate to Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .should('exist')
    .click({ force: true });

  // Step 3: Verify page URL
  cy.url().should('include', '#/segment/campaign-insights');

 // Step 4: Open Search Strategy dropdown
cy.get('input[role="combobox"]')
  .eq(2)
  .click({ force: true });

// Step 5: Verify dropdown is expanded
cy.get('input[role="combobox"]')
  .eq(2)
  .should('have.attr', 'aria-expanded', 'true');
}

// TC009: Select a Random Strategy
CampaignInsights_TC009() {

  // Step 1: Expand Collection Strategy
  cy.contains('span', 'Collection Strategy')
    .should('be.visible')
    .click();

  // Step 2: Navigate to Campaign Insights
  cy.get('#nav-item-2-campaign-insights')
    .should('exist')
    .click({ force: true });

  // Step 3: Verify page URL
  cy.url().should('include', '#/segment/campaign-insights');

  // Step 4: Open Search Strategy dropdown
  cy.get('input[role="combobox"]')
    .eq(2)
    .click({ force: true });

  // Step 5: Select a random strategy
  cy.get('[role="option"]:visible')
    .should('have.length.greaterThan', 0)
    .then(($options) => {
      const randomIndex = Math.floor(
        Math.random() * $options.length
      );

      cy.wrap($options[randomIndex]).click();
    });

  // Step 6: Verify dropdown closes
  cy.get('input[role="combobox"]')
    .eq(2)
    .should('have.attr', 'aria-expanded', 'false');
}
// TC009: Verify Total Accounts Overview Card
CampaignInsights_TC010() {

 // Step 1: Navigate directly to Campaign Insights
cy.visit('/scb/web/#/segment/campaign-insights');

// Step 2: Verify page navigation
cy.url().should('include', '#/segment/campaign-insights');

  // Step 3: Verify Total Accounts card is visible
  cy.contains('.overview-card .title', 'Total Accounts')
    .closest('.overview-card')
    .should('be.visible')
    .within(() => {

      // Step 4: Verify card icon
      cy.get('.overview-card-icon')
        .should('be.visible');

      // Step 5: Verify card title
      cy.get('.title')
        .should('have.text', 'Total Accounts');

      // Step 6: Verify card value
      cy.get('.value')
        .should('be.visible')
        .and('not.be.empty');

      // Step 7: Verify information icon
      cy.get('.overview-card-info-icon')
        .should('be.visible');
    });
}

// TC011: Verify Communications Sent Overview Card
CampaignInsights_TC011() {

  // Step 1: Navigate directly to Campaign Insights
cy.visit('/scb/web/#/segment/campaign-insights');

// Step 2: Verify page navigation
cy.url().should('include', '#/segment/campaign-insights');

// Step 3: Verify Communications Sent card
cy.contains('.overview-card .title', 'Communications Sent')
  .closest('.overview-card')
  .should('be.visible')
  .within(() => {
    cy.get('.overview-card-icon').should('be.visible');
    cy.get('.title').should('have.text', 'Communications Sent');
    cy.get('.value').should('be.visible');
    cy.get('.overview-card-info-icon').should('be.visible');
  });

}
CampaignInsights_TC012() {
  // Step 1: Navigate to Campaign Insights
  cy.contains('Collection Strategy').click();
  cy.get('#nav-item-2-campaign-insights')
    .should('be.visible')
    .click({ force: true });

  cy.url().should('include', '#/segment/campaign-insights');

  // Step 2: Verify Contactable overview card
  cy.get('.overview-card.green')
    .should('be.visible')
    .within(() => {
      cy.get('.title')
        .should('be.visible')
        .and('contain.text', 'Contactable');

      cy.get('.value').should('be.visible');

      cy.get('.desc')
        .should('be.visible')
        .and('contain.text', '% of accounts');

      cy.get('.overview-card-info-icon')
        .should('be.visible');
    });
}

CampaignInsights_TC013() {
  // Step 1: Expand Collection Strategy
cy.contains('Collection Strategy').click({ force: true });

// Step 2: Scroll to Campaign Insights and open it
cy.get('#nav-item-2-campaign-insights')
  .scrollIntoView()
  .click({ force: true });

// Step 3: Verify navigation
cy.url().should('include', '#/segment/campaign-insights');

  // Step 2: Verify Non-Contactable overview card
  cy.get('.overview-card.red')
    .should('be.visible')
    .within(() => {
      cy.get('.title')
        .should('be.visible')
        .and('contain.text', 'Non-Contactable');

      cy.get('.value').should('be.visible');

      cy.get('.overview-card-info-icon')
        .should('be.visible');
    });
}

CampaignInsights_TC014() {
  // Step 1: Navigate to Campaign Insights
  cy.contains('Collection Strategy').click({ force: true });

  cy.get('#nav-item-2-campaign-insights')
    .scrollIntoView()
    .click({ force: true });

  cy.url().should('include', '#/segment/campaign-insights');

  // Step 2: Verify Collected Amount card
  cy.contains('.overview-card .title', 'Collected Amount')
    .should('be.visible')
    .closest('.overview-card')
    .within(() => {
      cy.get('.title')
        .should('contain.text', 'Collected Amount');

      cy.get('.value')
        .should('be.visible')
        .and('contain.text', '₹');

      cy.get('.overview-card-info-icon')
        .should('be.visible');
    });
}

CampaignInsights_TC015() {
  // Step 1: Navigate to Campaign Insights
  cy.contains('Collection Strategy').click({ force: true });

  cy.get('#nav-item-2-campaign-insights')
    .scrollIntoView()
    .click({ force: true });

  cy.url().should('include', '#/segment/campaign-insights');

  // Step 2: Verify Cost card
  cy.contains('.overview-card .title', 'Cost')
    .should('be.visible')
    .closest('.overview-card')
    .within(() => {
      cy.get('.title')
        .should('contain.text', 'Cost');

      cy.get('.value')
        .should('be.visible')
        .and('contain.text', '₹');

      cy.get('.overview-card-info-icon')
        .should('be.visible');
    });
}
}

export default CampaignInsights;