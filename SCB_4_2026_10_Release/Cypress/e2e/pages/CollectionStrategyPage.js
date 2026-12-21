import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
import 'cypress-wait-until';


class CollectionStrategyPage {
    constructor(locators) {
        this.locators = locators;
    }

CollectionStrategyPage_1() {

    // Step 1: Click Collection Strategy
    cy.xpath(this.locators.ClickOn_CollectionStrategy)
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Click Design Digital Strategy
    cy.get(this.locators.ClickOn_DesignDigitalStrategy)
        .should('exist')
        .click({ force: true });
    cy.wait(2000);



    // Step 4: Verify text area
    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('be.visible');

    // Step 5: Verify Generate Strategy button
    cy.xpath(this.locators.GenerateStrategyButton)
        .should('be.visible')
        .and('be.enabled');
}


// TC_002: Verify Design Digital Strategy field availability
CollectionStrategyPage_2() {

    // Step 1: Click Collection Strategy
    cy.xpath(this.locators.ClickOn_CollectionStrategy)
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Click Design Digital Strategy
    cy.get(this.locators.ClickOn_DesignDigitalStrategy)
        .should('exist')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Verify Design Digital Strategy field is visible
    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('be.visible');

    // Step 4: Verify field is enabled
    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('be.enabled');

    // Step 5: Verify textarea has 6 rows
    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('have.attr', 'rows', '6');

    // Step 6: Verify maximum character limit is 300
    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('have.attr', 'maxlength', '300');
}


// TC_003: Verify mandatory validation for Design Digital Strategy
CollectionStrategyPage_3() {

    // Step 1: Click Collection Strategy
    cy.xpath(this.locators.ClickOn_CollectionStrategy)
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Click Design Digital Strategy
    cy.get(this.locators.ClickOn_DesignDigitalStrategy)
        .should('exist')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Verify Design Digital Strategy field is blank
    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('be.visible')
        .and('have.value', '');

    // Step 4: Click Generate Strategy without entering text
    cy.xpath(this.locators.GenerateStrategyButton)
        .should('be.visible')
        .and('be.enabled')
        .click({ force: true });

    cy.wait(1000);

    // Step 5: Verify Warning title
    cy.get(this.locators.StrategyWarningTitle)
        .should('be.visible')
        .and('contain.text', 'Warning!');

    // Step 6: Verify mandatory validation message
    cy.get(this.locators.StrategyWarningMessage)
        .should('be.visible')
        .and('have.text', 'Please describe your strategy to generate.');
}


// TC_004: Verify Generate Strategy with valid input
CollectionStrategyPage_4() {

    // Step 1: Click Collection Strategy
    cy.xpath(this.locators.ClickOn_CollectionStrategy)
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Click Design Digital Strategy
    cy.get(this.locators.ClickOn_DesignDigitalStrategy)
        .should('exist')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter valid strategy description
    const strategyText = 'Target 15-45 DPD customers, medium risk. Maximize collections in 14 days. Prefer WhatsApp and SMS, avoid calling early.';

    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('be.visible')
        .clear()
        .type(strategyText);

    cy.wait(1000);

    // Step 4: Verify entered description
    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('have.value', strategyText);

    // Step 5: Click Generate Strategy
    cy.xpath(this.locators.GenerateStrategyButton)
        .should('be.visible')
        .and('be.enabled')
        .click({ force: true });

    cy.wait(5000);
}

// TC_005: Verify Strategy Name field availability
CollectionStrategyPage_5() {

    // Step 1: Navigate to Collection Strategy
    cy.xpath(this.locators.ClickOn_CollectionStrategy)
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Click Design Digital Strategy
    cy.get(this.locators.ClickOn_DesignDigitalStrategy)
        .should('exist')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter valid strategy description
    const strategyText = 'Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.';

    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .clear()
        .type(strategyText);
    cy.wait(1000);

    // Step 4: Click Generate Strategy
    cy.xpath(this.locators.GenerateStrategyButton)
        .should('be.visible')
        .click({ force: true });
    cy.wait(5000);

    /// Step 5: Wait for AI-generated Strategy Name field
cy.get(this.locators.StrategyNameInput, { timeout: 20000 })
    .should('be.visible');

// Step 6: Verify Strategy Name field is enabled
cy.get(this.locators.StrategyNameInput)
    .should('be.enabled');

// Step 7: Verify maximum character limit
cy.get(this.locators.StrategyNameInput)
    .should('have.attr', 'maxlength', '100');

// Step 8: Verify generated Strategy Name is populated
cy.get(this.locators.StrategyNameInput)
    .should('not.have.value', '');
}

// TC_006: Verify Add Strategy Step button label
CollectionStrategyPage_6() {

    // Step 1: Navigate to Collection Strategy
    cy.xpath(this.locators.ClickOn_CollectionStrategy)
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Click Design Digital Strategy
    cy.get(this.locators.ClickOn_DesignDigitalStrategy)
        .should('exist')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    const strategyText = 'Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.';

    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('be.visible')
        .clear()
        .type(strategyText);
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.xpath(this.locators.GenerateStrategyButton)
        .should('be.visible')
        .click({ force: true });
    cy.wait(5000);

    // Step 5: Scroll down to Add Strategy Step button
    cy.get(this.locators.AddStrategyStepButton)
        .scrollIntoView()
        .should('be.visible');

    // Step 6: Verify button label
    cy.get(this.locators.AddStrategyStepButton)
        .should('contain.text', 'Add Strategy Step')
        .and('not.contain.text', 'Add Strategy Day');
}

// TC_007: Verify Edit in Template Editor button label
CollectionStrategyPage_7() {

   
    // Step 1: Navigate to Collection Strategy
    cy.xpath(this.locators.ClickOn_CollectionStrategy)
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Click Design Digital Strategy
    cy.get(this.locators.ClickOn_DesignDigitalStrategy)
        .should('exist')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    const strategyText = 'Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.';

    cy.get(this.locators.DesignDigitalStrategyTextArea)
        .should('be.visible')
        .clear()
        .type(strategyText);
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.xpath(this.locators.GenerateStrategyButton)
        .should('be.visible')
        .click({ force: true });
    cy.wait(5000);
    // Step 4: Scroll down to communication action
    cy.xpath(this.locators.EditInTemplateEditorButton)
        .scrollIntoView()
        .should('be.visible');

    // Step 5: Verify button label
    cy.xpath(this.locators.EditInTemplateEditorButton)
        .should('have.text', 'Edit in Template Editor');

    // Step 6: Verify old button label is not displayed
    cy.contains('span', 'Copy to Template')
        .should('not.exist');
}


CollectionStrategyPage_8() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.', { delay: 10 });

    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });

    cy.wait(15000);

    // Step 5: Scroll to Email strategy step
    cy.contains('span', 'Edit in Template Editor')
        .scrollIntoView()
        .should('be.visible');

    // Step 6: Open Email Template Editor
    cy.contains('span', 'Edit in Template Editor')
        .click({ force: true });

    cy.wait(2000);

    // Step 7: Verify Channel Type
    cy.get(this.locators.ChannelTypeDropdown)
        .should('have.value', 'email');

    // Step 8: Verify Entry Point
    cy.get(this.locators.EntryPointDropdown)
        .should('have.value', 'Account');

    // Step 9: Verify Recipient Type
    cy.get(this.locators.RecipientTypeDropdown)
        .should('have.value', 'Customer');

    // Step 10: Verify Tone
    cy.get(this.locators.ToneDropdown)
        .should('have.value', 'Firm');

}

CollectionStrategyPage_9() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(5000);

    // Step 5: Open Email Template Editor
    cy.contains('span', 'Edit in Template Editor')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 6: Verify Channel Type is disabled
    cy.get(this.locators.ChannelTypeDropdown)
        .should('be.disabled')
        .and('have.value', 'email');

    // Step 7: Verify Entry Point is disabled
    cy.get(this.locators.EntryPointDropdown)
        .should('be.disabled')
        .and('have.value', 'Account');

    // Step 8: Verify Recipient Type is disabled
    cy.get(this.locators.RecipientTypeDropdown)
        .should('be.disabled')
        .and('have.value', 'Customer');

    // Step 9: Verify Tone is disabled
    cy.get(this.locators.ToneDropdown)
        .should('be.disabled')
        .and('have.value', 'Firm');
}


CollectionStrategyPage_10() {

   // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(11000);

    
// Step: Find and scroll the main content container
cy.get('body').then($body => {
    const scrollableElements = [...$body[0].querySelectorAll('*')]
        .filter(element => {
            const style = window.getComputedStyle(element);
            const rect = element.getBoundingClientRect();

            return element.scrollHeight > element.clientHeight + 10 &&
                ['auto', 'scroll'].includes(style.overflowY) &&
                rect.left > 250 &&
                rect.width > 300;
        });

    expect(scrollableElements.length, 'Main scrollable container').to.be.greaterThan(0);

    const mainContainer = scrollableElements.sort(
        (a, b) => b.scrollHeight - a.scrollHeight
    )[0];

    mainContainer.scrollTo({
        top: mainContainer.scrollHeight,
        behavior: 'instant'
    });
});

cy.wait(2000);

// Step 4: Find and select Day 2 - SMS strategy card
cy.get('button.timeline-item')
    .should('exist')
    .then($items => {
        const smsStep = [...$items].find(item =>
            item.innerText.includes('Day 3') &&
            item.innerText.includes('SMS')
        );

        expect(smsStep, 'Day 3 SMS strategy card').to.exist;

        cy.wrap(smsStep)
            .scrollIntoView()
            .click({ force: true });
    });

cy.wait(1500);

// Step 5: Click Edit in Template Editor
cy.contains('button', 'Edit in Template Editor')
    .scrollIntoView()
    .should('be.visible')
    .click({ force: true });

cy.wait(2000);

    // Step 5: Verify Channel Type = SMS
    cy.get(this.locators.ChannelTypeDropdown)
        .should('have.value', 'sms')
        .and('be.disabled');

    // Step 6: Verify Entry Point = Account
    cy.get(this.locators.EntryPointDropdown)
        .should('have.value', 'Account')
        .and('be.disabled');

    // Step 7: Verify Recipient Type = Customer
    cy.get(this.locators.RecipientTypeDropdown)
        .should('have.value', 'Customer')
        .and('be.disabled');

    // Step 8: Verify Tone = Moderate
    cy.get(this.locators.ToneDropdown)
        .should('have.value', 'Firm')
        .and('be.disabled');
}



CollectionStrategyPage_11() {

    
   // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(12000);

    
// Step: Find and scroll the main content container
cy.get('body').then($body => {
    const scrollableElements = [...$body[0].querySelectorAll('*')]
        .filter(element => {
            const style = window.getComputedStyle(element);
            const rect = element.getBoundingClientRect();

            return element.scrollHeight > element.clientHeight + 10 &&
                ['auto', 'scroll'].includes(style.overflowY) &&
                rect.left > 250 &&
                rect.width > 300;
        });

    expect(scrollableElements.length, 'Main scrollable container').to.be.greaterThan(0);

    const mainContainer = scrollableElements.sort(
        (a, b) => b.scrollHeight - a.scrollHeight
    )[0];

    mainContainer.scrollTo({
        top: mainContainer.scrollHeight,
        behavior: 'instant'
    });
});

cy.wait(2000);

// Step 4: Find and select Day 2 - SMS strategy card
cy.get('button.timeline-item')
    .should('exist')
    .then($items => {
        const smsStep = [...$items].find(item =>
            item.innerText.includes('Day 3') &&
            item.innerText.includes('SMS')
        );

        expect(smsStep, 'Day 3 SMS strategy card').to.exist;

        cy.wrap(smsStep)
            .scrollIntoView()
            .click({ force: true });
    });

cy.wait(1500);
    // Step 5: Click Edit in Template Editor
    cy.contains('button', 'Edit in Template Editor')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });

    cy.wait(2000);

    // Step 6: Verify Channel Type is read-only
    cy.get(this.locators.ChannelTypeDropdown)
        .should('be.disabled')
        .and('have.value', 'sms');

    // Step 7: Verify Entry Point is read-only
    cy.get(this.locators.EntryPointDropdown)
        .should('be.disabled')
        .and('have.value', 'Account');

    // Step 8: Verify Recipient Type is read-only
    cy.get(this.locators.RecipientTypeDropdown)
        .should('be.disabled')
        .and('have.value', 'Customer');

    // Step 9: Verify Tone is read-only
    cy.get(this.locators.ToneDropdown)
        .should('be.disabled')
        .and('have.value', 'Firm');
}



CollectionStrategyPage_12() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(11000);

    // Step 5: Scroll the main content container to the timeline
    cy.get('body').then($body => {
        const scrollableElements = [...$body[0].querySelectorAll('*')]
            .filter(element => {
                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return element.scrollHeight > element.clientHeight + 10 &&
                    ['auto', 'scroll'].includes(style.overflowY) &&
                    rect.left > 250 &&
                    rect.width > 300;
            });

        expect(scrollableElements.length, 'Main scrollable container')
            .to.be.greaterThan(0);

        const mainContainer = scrollableElements.sort(
            (a, b) => b.scrollHeight - a.scrollHeight
        )[0];

        mainContainer.scrollTo({
            top: mainContainer.scrollHeight,
            behavior: 'instant'
        });
    });

    cy.wait(2000);

    // Step 6: Find and select Day 5 - WhatsApp strategy card
    cy.get('button.timeline-item')
        .should('exist')
        .then($items => {
            const whatsappStep = [...$items].find(item =>
                item.innerText.includes('Day 5') &&
                item.innerText.includes('WhatsApp')
            );

            expect(whatsappStep, 'Day 5 WhatsApp strategy card').to.exist;

            cy.wrap(whatsappStep)
                .scrollIntoView()
                .click({ force: true });
        });

    cy.wait(1500);

    // Step 7: Click Edit in Template Editor
    cy.contains('button', 'Edit in Template Editor')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });

    cy.wait(2000);

    // Step 8: Verify Channel Type = WhatsApp
    cy.get(this.locators.ChannelTypeDropdown)
        .should('have.value', 'whatsapp')
        .and('be.disabled');

    // Step 9: Verify Entry Point = Account
    cy.get(this.locators.EntryPointDropdown)
        .should('have.value', 'Account')
        .and('be.disabled');

    // Step 10: Verify Recipient Type = Customer
    cy.get(this.locators.RecipientTypeDropdown)
        .should('have.value', 'Customer')
        .and('be.disabled');

    // Step 11: Verify Tone = Firm
    cy.get(this.locators.ToneDropdown)
        .should('have.value', 'Firm')
        .and('be.disabled');
}



CollectionStrategyPage_13() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(13000);

    // Step 5: Scroll the main content container to the timeline
    cy.get('body').then($body => {
        const scrollableElements = [...$body[0].querySelectorAll('*')]
            .filter(element => {
                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return element.scrollHeight > element.clientHeight + 10 &&
                    ['auto', 'scroll'].includes(style.overflowY) &&
                    rect.left > 250 &&
                    rect.width > 300;
            });

        expect(scrollableElements.length, 'Main scrollable container')
            .to.be.greaterThan(0);

        const mainContainer = scrollableElements.sort(
            (a, b) => b.scrollHeight - a.scrollHeight
        )[0];

        mainContainer.scrollTo({
            top: mainContainer.scrollHeight,
            behavior: 'instant'
        });
    });

    cy.wait(2000);

    // Step 6: Find and select Day 5 - WhatsApp strategy card
    cy.get('button.timeline-item')
        .should('exist')
        .then($items => {
            const whatsappStep = [...$items].find(item =>
                item.innerText.includes('Day 5') &&
                item.innerText.includes('WhatsApp')
            );

            expect(whatsappStep, 'Day 5 WhatsApp strategy card').to.exist;

            cy.wrap(whatsappStep)
                .scrollIntoView()
                .click({ force: true });
        });

    cy.wait(1500);

    // Step 7: Open Edit in Template Editor
    cy.contains('button', 'Edit in Template Editor')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });

    cy.wait(2000);

    // Step 8: Verify Channel Type cannot be modified
    cy.get(this.locators.ChannelTypeDropdown)
        .should('have.value', 'whatsapp')
        .and('be.disabled');

    // Step 9: Verify Entry Point cannot be modified
    cy.get(this.locators.EntryPointDropdown)
        .should('have.value', 'Account')
        .and('be.disabled');

    // Step 10: Verify Recipient Type cannot be modified
    cy.get(this.locators.RecipientTypeDropdown)
        .should('have.value', 'Customer')
        .and('be.disabled');

    // Step 11: Verify Tone cannot be modified
    cy.get(this.locators.ToneDropdown)
        .should('have.value', 'Firm')
        .and('be.disabled');
}



CollectionStrategyPage_14() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(15000);

    // Step 5: Scroll to the main content timeline
    cy.get('body').then($body => {
        const scrollableElements = [...$body[0].querySelectorAll('*')]
            .filter(element => {
                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return element.scrollHeight > element.clientHeight + 10 &&
                    ['auto', 'scroll'].includes(style.overflowY) &&
                    rect.left > 250 &&
                    rect.width > 300;
            });

        expect(scrollableElements.length).to.be.greaterThan(0);

        const mainContainer = scrollableElements.sort(
            (a, b) => b.scrollHeight - a.scrollHeight
        )[0];

        mainContainer.scrollTo({
            top: mainContainer.scrollHeight,
            behavior: 'instant'
        });
    });

    cy.wait(2000);

    // Step 6: Select Day 5 - WhatsApp strategy
    cy.get('button.timeline-item')
        .should('exist')
        .then($items => {
            const whatsappStep = [...$items].find(item =>
                item.innerText.includes('Day 5') &&
                item.innerText.includes('WhatsApp')
            );

            expect(whatsappStep, 'Day 5 WhatsApp strategy').to.exist;

            cy.wrap(whatsappStep)
                .scrollIntoView()
                .click({ force: true });
        });

    cy.wait(1500);

    // Step 7: Open Edit in Template Editor
    cy.contains('button', 'Edit in Template Editor')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 8: Enter Template Name
cy.get(this.locators.TemplateNameInput)
    .should('be.visible')
    .clear()
    .type('WHATSAPPTEMPLATE009');

cy.wait(1000);

// Step 9: Verify Template Name
cy.get(this.locators.TemplateNameInput)
    .should('have.value', 'WHATSAPPTEMPLATE009');

// Step 10: Enter Campaign Name
cy.get(this.locators.CampaignNameInput)
    .should('be.visible')
    .clear()
    .type('WHATSAPPCAMPAIGN009');

cy.wait(1000);

// Step 11: Verify Campaign Name
cy.get(this.locators.CampaignNameInput)
    .should('have.value', 'WHATSAPPCAMPAIGN009');

    // Step 10: Scroll to action buttons
    cy.get(this.locators.CampaignNameInput)
        .scrollIntoView();
    cy.wait(1000);

    // Step 11: Verify Cancel button
    cy.contains('button', 'Cancel')
        .should('be.visible')
        .and('be.enabled');

    // Step 12: Verify Create Template button
    cy.contains('button', 'Create Template')
        .should('be.visible')
        .and('be.enabled');

    // Step 13: Click Create Template
    cy.contains('button', 'Create Template')
        .click({ force: true });

    cy.wait(3000);
}



CollectionStrategyPage_15() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(15000);

    // Step 5: Scroll main content to timeline
    cy.get('body').then($body => {
        const scrollableElements = [...$body[0].querySelectorAll('*')]
            .filter(element => {
                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return element.scrollHeight > element.clientHeight + 10 &&
                    ['auto', 'scroll'].includes(style.overflowY) &&
                    rect.left > 250 &&
                    rect.width > 300;
            });

        expect(scrollableElements.length).to.be.greaterThan(0);

        const mainContainer = scrollableElements.sort(
            (a, b) => b.scrollHeight - a.scrollHeight
        )[0];

        mainContainer.scrollTo({
            top: mainContainer.scrollHeight,
            behavior: 'instant'
        });
    });

    cy.wait(2000);

    // Step 6: Select Day 4 - WhatsApp strategy
    cy.get('button.timeline-item')
        .should('exist')
        .then($items => {
            const whatsappStep = [...$items].find(item =>
                item.innerText.includes('Day 4') &&
                item.innerText.includes('WhatsApp')
            );

            expect(whatsappStep, 'Day 4 WhatsApp strategy').to.exist;

            cy.wrap(whatsappStep)
                .scrollIntoView()
                .click({ force: true });
        });

    cy.wait(1500);

    // Step 7: Open Edit in Template Editor
    cy.contains('button', 'Edit in Template Editor')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });

    cy.wait(2000);

    // Step 8: Enter Template Name
    cy.get('#templateName')
        .should('be.visible')
        .clear()
        .type('WHATSAPPTEMPLATE008');

    cy.wait(1000);

    // Step 9: Verify Template Name
    cy.get('#templateName')
        .should('have.value', 'WHATSAPPTEMPLATE008');

    // Step 10: Verify Channel Type
    cy.get('select[formcontrolname="channelType"]')
        .should('have.value', 'whatsapp')
        .and('be.disabled');

    // Step 11: Enter Campaign Name
    cy.get('#dltTemplateId')
        .should('be.visible')
        .clear()
        .type('WHATSAPPCAMPAIGN009');

    cy.wait(1000);

    // Step 12: Verify Campaign Name
    cy.get('#dltTemplateId')
        .should('have.value', 'WHATSAPPCAMPAIGN009');

    // Step 13: Scroll to bottom of Template Editor
    cy.get('button')
        .contains('Create Template')
        .scrollIntoView();

    cy.wait(1000);

    // Step 14: Verify Create Template button
    cy.contains('button', 'Create Template')
        .should('be.visible')
        .and('be.enabled');

    // Step 13: Click Create Template
    cy.contains('button', 'Create Template')
        .click({ force: true });

    cy.wait(3000);

    // Step 16: Verify Template Editor is closed
    cy.get('#templateName')
        .should('not.exist');
}


CollectionStrategyPage_16() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(11000);

    // Step 5: Scroll main content to the strategy timeline
    cy.get('body').then($body => {
        const scrollableElements = [...$body[0].querySelectorAll('*')]
            .filter(element => {
                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return element.scrollHeight > element.clientHeight + 10 &&
                    ['auto', 'scroll'].includes(style.overflowY) &&
                    rect.left > 250 &&
                    rect.width > 300;
            });

        expect(scrollableElements.length).to.be.greaterThan(0);

        const mainContainer = scrollableElements.sort(
            (a, b) => b.scrollHeight - a.scrollHeight
        )[0];

        mainContainer.scrollTo({
            top: mainContainer.scrollHeight,
            behavior: 'instant'
        });
    });

    cy.wait(2000);

    // Step 6: Select the first available strategy step
    cy.get('button.timeline-item')
        .should('have.length.greaterThan', 0)
        .first()
        .scrollIntoView()
        .click({ force: true });

    cy.wait(1500);

    // Step 7: Verify Attach Pre-Existing Template button
    cy.get(this.locators.AttachPreExistingTemplateButton)
        .scrollIntoView()
        .should('be.visible')
        .and('contain.text', 'Attach Pre-Existing Template');
}



CollectionStrategyPage_17() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(15000);

    // Step 5: Scroll the main content container
    cy.get('body').then($body => {
        const scrollableElements = [...$body[0].querySelectorAll('*')]
            .filter(element => {
                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return element.scrollHeight > element.clientHeight + 10 &&
                    ['auto', 'scroll'].includes(style.overflowY) &&
                    rect.left > 250 &&
                    rect.width > 300;
            });

        expect(scrollableElements.length).to.be.greaterThan(0);

        const mainContainer = scrollableElements.sort(
            (a, b) => b.scrollHeight - a.scrollHeight
        )[0];

        mainContainer.scrollTo({
            top: mainContainer.scrollHeight,
            behavior: 'instant'
        });
    });

    cy.wait(2000);

    // Step 6: Select the first strategy step
    cy.get('button.timeline-item')
        .should('have.length.greaterThan', 0)
        .first()
        .scrollIntoView()
        .click({ force: true });

    cy.wait(1500);

    cy.contains('h6', 'Select Template')
    .should('be.visible')
    .invoke('text')
    .then(text => {
        expect(text.trim()).to.equal('Select Template');
    });

}



CollectionStrategyPage_18() {
  // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Design Digital Strategy
    cy.get('#nav-item-2-design-digital-strategy')
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Enter strategy description
    cy.get('textarea[placeholder*="Target 15-45 DPD customers"]')
        .should('be.visible')
        .clear()
        .type('Target 15-45 DPD customers, medium risk. Maximize collections in 14 days.');
    cy.wait(1000);

    // Step 4: Generate Strategy
    cy.contains('button', 'Generate Strategy')
        .should('be.visible')
        .click({ force: true });
    cy.wait(15000);

    
    // Step 5: Scroll the main content container
    cy.get('body').then($body => {
        const scrollableElements = [...$body[0].querySelectorAll('*')]
            .filter(element => {
                const style = window.getComputedStyle(element);
                const rect = element.getBoundingClientRect();

                return element.scrollHeight > element.clientHeight + 10 &&
                    ['auto', 'scroll'].includes(style.overflowY) &&
                    rect.left > 250 &&
                    rect.width > 300;
            });

        expect(scrollableElements.length).to.be.greaterThan(0);

        const mainContainer = scrollableElements.sort(
            (a, b) => b.scrollHeight - a.scrollHeight
        )[0];

        mainContainer.scrollTo({
            top: mainContainer.scrollHeight,
            behavior: 'instant'
        });
    });
    // Step 1: Verify Attach Pre-Existing Template button
    cy.contains('button', 'Attach Pre-Existing Template')
        .should('be.visible')
        .click({ force: true });

    cy.wait(1500);

    // Step 2: Identify the correct attachment modal
cy.contains('h3', 'Attach Pre-Existing Template')
    .should('be.visible')
    .closest('.enc-card')
    .as('attachTemplateModal');

// Step 3: Verify Tone options
cy.get('@attachTemplateModal').within(() => {
    cy.get('button.tone-pill')
        .should('have.length', 5);

    cy.get('button.tone-pill.active')
        .should('contain.text', 'Firm');
});

// Step 4: Open Select Template dropdown
cy.get('@attachTemplateModal')
    .find('ng-select[formcontrolname="templateId"]')
    .should('be.visible')
    .within(() => {
        cy.get('input[role="combobox"]')
            .should('exist')
            .click({ force: true });
    });

cy.wait(1500);

// Step 5: Verify dropdown is expanded
cy.get('@attachTemplateModal')
    .find('ng-select[formcontrolname="templateId"] input[role="combobox"]')
    .should('have.attr', 'aria-expanded', 'true');

// Step 6: Verify available templates
cy.get('#templateList .ng-dropdown-panel .ng-option')
    .then($options => {
        cy.log('Available templates: ' + $options.length);

        expect($options.length, 'Available templates').to.be.greaterThan(0);

        // Step 7: Select the first available template
        cy.wrap($options.first())
            .click({ force: true });
    });

cy.wait(1000);

// Step 8: Scroll to modal footer
cy.get('@attachTemplateModal')
    .find('.card-footer')
    .scrollIntoView({ block: 'center' });

cy.wait(1000);

// Step 9: Verify Submit button
cy.get('@attachTemplateModal')
    .find('.card-footer')
    .contains('button', 'Submit')
    .should('be.visible')
    .and('be.enabled');

// Step 10: Verify Cancel button
cy.get('@attachTemplateModal')
    .find('.card-footer')
    .contains('button', 'Cancel')
    .should('be.visible')
    .and('be.enabled');

// Step 11: Click Submit
cy.get('@attachTemplateModal')
    .find('.card-footer')
    .contains('button', 'Submit')
    .click({ force: true });

cy.wait(3000);

// Step 12: Verify modal closes
cy.contains('h3', 'Attach Pre-Existing Template')
    .should('not.exist');
}



CollectionStrategyPage_19() {

    // Step 1: Expand Collection Strategy
cy.contains('span', 'Collection Strategy')
    .click({ force: true });

cy.wait(1000);

// Step 2: Click Execution Monitor
cy.get('#nav-item-2-campaign-execution-monitor')
    .click({ force: true });

cy.wait(2000);

    // Step 4: Verify Search Campaigns auto-predictive filter
    cy.get('input[role="combobox"]')
        .should('be.visible')
        .and('have.attr', 'aria-autocomplete', 'list')
        .and('have.attr', 'autocomplete', 'off');

    // Step 5: Verify Apply button
    cy.contains('button', 'Apply')
        .should('be.visible')
        .and('be.enabled');
}


CollectionStrategyPage_20() {

    // Step 1: Expand Collection Strategy
    cy.contains('span', 'Collection Strategy')
        .click({ force: true });
    cy.wait(1000);

    // Step 2: Open Execution Monitor
    cy.get('#nav-item-2-campaign-execution-monitor')
        .click({ force: true });
    cy.wait(2000);

    // Step 3: Open Search Campaigns dropdown
    cy.get('input[role="combobox"]')
        .should('be.visible')
        .click({ force: true });
    cy.wait(1500);

    // Step 4: Verify campaign options are displayed
    cy.get('.ng-dropdown-panel .ng-option')
        .should('be.visible')
        .and('have.length.greaterThan', 0);
}

}

export default CollectionStrategyPage;
