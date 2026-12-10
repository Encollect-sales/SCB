
class CreateAICallFlowPage {

    constructor(locators) {
        this.locators = locators;
        this.flowName = 'PTP';
    }

    navigateToAICallStrategy() {

        cy.contains('Collection Strategy').scrollIntoView().click({ force: true });
        cy.wait(3000);
        cy.contains('Digital Strategies').scrollIntoView().click({ force: true });
        cy.wait(5000);
        cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button').click({ force: true });
        cy.wait(2000);
        cy.get(':nth-child(2) > .dropdown-item').contains('Duplicate').click({ force: true });
        cy.wait(2000);

        // Pick the timeline step whose channel is AI Call (falls back to the last step)
        cy.get('.timeline-list > .timeline-item').then($items => {
            const $aiCall = $items.filter((i, el) =>
                Cypress.$(el).find('option:selected').text().includes('AI Call')
            );
            const $target = $aiCall.length ? $aiCall.first() : $items.last();
            cy.wrap($target).scrollIntoView().click({ force: true });
        });
        cy.wait(2000);
    }

    verifyAttachFlowButtonVisible() {

        cy.contains(/Attach Flow|Attach Pre-Existing Flow|Attach Flow/).scrollIntoView().should('be.visible');

    }

    clickAttachFlow() {

     cy.contains(/Change Flow|Attach Pre-Existing Flow|Attach Flow/)
  .scrollIntoView()
  .should('be.visible')
  .click({ force: true });

cy.wait(2000);
    }

    verifySelectFlowPopupDisplayed() {

        cy.contains(/Attach Pre-Existing Flow|Attach Flow/).scrollIntoView().should('be.visible');

    }

    verifySelectFlowDropdownDisplayed() {

        cy.contains('Select Flow').should('be.visible');
        cy.get('.modal-content .ng-select, .modal-content select').first().should('be.visible');

    }

    openFlowDropdown() {

      cy.get('.ng-arrow-wrapper').click({force:true});
        cy.wait(2000);

    }

    verifyFlowListDisplayed() {

        this.openFlowDropdown();
        cy.get('.ng-option-label').should('have.length.greaterThan', 0);

    }

    verifyOnlyPTPFlowAvailable() {

        this.openFlowDropdown();
        cy.get('.ng-option-label').then($options => {
            const actual = [...$options].map(o => o.textContent.trim()).filter(Boolean);
            expect(actual).to.deep.equal([this.flowName]);
        });

    }

    selectFlow(flowName = this.flowName) {

        this.openFlowDropdown();
        cy.contains('.ng-option-label', flowName).should('be.visible').click({ force: true });
        cy.wait(1000);

    }

    verifyFlowSelected(flowName = this.flowName) {

        cy.get('.modal-content').should('contain.text', flowName);

    }

    clickSubmit() {

        cy.contains('.modal-content button', 'Submit').click({ force: true });
        cy.wait(2000);

    }

    clickCancel() {

        cy.contains('.modal-content button', 'Cancel').click({ force: true });
        cy.wait(1000);

    }

    closeFlowPopup() {

        this.clickCancel();

    }

    verifyPopupClosed() {

        cy.contains(/Selected Flow: Flow Name: PTP/).should('not.exist');

    }
     verifypopupclosed() {

        cy.contains(/Selected Flow: Flow Name: PTP/).should('exist');

    }

    


    verifyPopupStillOpen() {

        cy.contains('Select Flow').should('be.visible');

    }

    verifyFlowAttached(flowName = this.flowName) {

        cy.get(':nth-child(2) > .ai-message-preview').should('contain.text', flowName);

    }

    verifyNoFlowAttached() {

        cy.get('.timeline-list').should('not.contain.text', this.flowName);

    }

    verifySelectFlowMandatory() {

        cy.contains(/select flow.*(required|mandatory)|(required|mandatory).*select flow|please select/i)
            .should('be.visible');
        this.verifyPopupStillOpen();

    }

    verifyFlowAttachedAndSaved() {

        cy.contains('Success').should('be.visible');

    }
    saveStrategy(){
        const randomName = `Campaign${Math.random().toString(36).substring(2, 8)}`;
    cy.get('.form-control').first().clear({ force: true }).type(randomName, { force: true });
    cy.wait(2000);
    cy.get(".sticky-footer > .d-flex > .btn").click({force:true});

    }
     verifyButtonLabel(label) {

        cy.contains('button', label).scrollIntoView().should('be.visible');

    }

    verifyChangeFlowButtonDisplayed() {

        this.verifyButtonLabel('Change Flow');
        cy.contains('button', 'Attach Flow').should('not.exist');

    }

    clickChangeFlow() {

        cy.contains('button', 'Change Flow').scrollIntoView()
            .should('be.visible')
            .click({ force: true });
        cy.wait(2000);

    }

    selectAnotherFlow() {

        this.openFlowDropdown();

        return cy.get('.ng-option-label').then($options => {
            const names = [...$options].map(o => o.textContent.trim()).filter(Boolean);
            return cy.get('.timeline-list').invoke('text').then(text => {
                const other = names.find(n => !text.includes(n)) || names[0];
                cy.contains('.ng-option-label', other).click({ force: true });
                cy.wait(1000);
                return cy.wrap(other);
            });
        });

    }

    verifyFlowNameDisplayed(flowName = this.flowName) {

        cy.get(':nth-child(2) > .ai-message-preview').should('contain.text', flowName);

    }

    verifyPreviousFlowReplaced(previousFlow, newFlow) {

        cy.get('.timeline-list').should('contain.text', newFlow);
        if (previousFlow !== newFlow) {
            cy.get('.timeline-list').should('not.contain.text', previousFlow);
        }

    }

    getStepsSnapshot() {

        return cy.get('.timeline-list > .timeline-item').then($items =>
            [...$items].map(item =>
                [...item.querySelectorAll('select')].map(s => s.value).join('|')
            )
        );

    }

    verifyOtherStepsUnchanged(before) {

        cy.get('.timeline-list > .timeline-item').then($items => {
            [...$items].forEach((item, index) => {
                const isAICall = item.textContent.includes('Change Flow') || item.textContent.includes('Attach Flow');
                if (!isAICall) {
                    const now = [...item.querySelectorAll('select')].map(s => s.value).join('|');
                    expect(now, 'step ' + index).to.equal(before[index]);
                }
            });
        });

    }

    reopenSavedStrategy() {

        cy.contains('Collection Strategy').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.contains('Digital Strategies').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button').click({ force: true });
        cy.wait(1000);
        cy.get(':nth-child(2) > .dropdown-item').click({ force: true });
        cy.wait(2000);
        cy.get('.timeline-list > :nth-child(4)').click({ force: true });

    }

    // NOTE: selectors for campaign execution are not part of the uploaded pages - adjust to your UI.
    executeCampaign() {

        cy.contains('Campaign').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.contains(/Execute|Run|Start/).first().scrollIntoView().click({ force: true });
        cy.wait(2000);

    }

    verifyAICallInitiated() {

        cy.contains(/AI call (initiated|triggered)|call initiated/i, { timeout: 30000 })
            .should('be.visible');

    }

    verifyExecutionBlockedWithoutFlow() {

        cy.contains(/flow.*(required|mandatory|not attached)|attach.*flow/i)
            .should('be.visible');
        cy.contains(/AI call (initiated|triggered)|call initiated/i).should('not.exist');

    }

    selectAICallIfPresent() {
    cy.get('.align-center').then(($elements) => {
        const aiCall = [...$elements].find(el =>
            el.innerText.includes('AI Call')
        );

        if (aiCall) {
            cy.wrap(aiCall).click({ force: true });
        }
    });
}


}

export default CreateAICallFlowPage;
