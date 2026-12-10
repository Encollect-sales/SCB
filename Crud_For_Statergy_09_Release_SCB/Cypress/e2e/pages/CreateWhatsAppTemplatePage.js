
class CreateWhatsAppTemplatePage {

    navigateToWhatsAppStrategy() {

        cy.contains('Collection Strategy').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.contains('Digital Strategies').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button').click({ force: true });
        cy.wait(2000);
        cy.get(':nth-child(2) > .dropdown-item').contains('Duplicate').click({ force: true });
        cy.wait(2000);

      
    }


    clickCopyToTemplate() {
        cy.wait(2000);
        cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView()
            .should('be.visible')
            .click({ force: true });

    }

    verifyCopyToTemplateButtonVisible() {
        cy.wait(2000);
        cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView()
            .should('be.visible');

    }

    verifyCreateCommunicationTemplateScreen() {

        cy.contains('Create Communication Template').scrollIntoView()
            .should('exist');

    }

    verifyChannelTypeWhatsApp() {

        cy.get('#channelType').should('contain.text', 'WhatsApp');

    }
    messagetypewhatsapp(){
             cy.get('.timeline-list > :nth-child(3)').click({force:true});

    }

    verifyRecipientTypeCustomer() {

        cy.get(':nth-child(4) > .form-control-group > .form-select')
            .should('contain.text', 'Customer');

    }

    verifyWhatsAppBodyPopulated() {

        cy.get('.editor-container > .form-control').scrollIntoView()
            .should('be.visible')
            .then($el => {
                const content = ($el.val() || $el.text()).trim();
                expect(content, 'WhatsApp Template Body').to.not.be.empty;
            });

    }

    verifyWhatsAppBodyMatchesAIContent() {

        cy.get(':nth-child(1) > .ai-message-preview')
            .invoke('text')
            .then(aiText => {
                const expected = aiText
                    .replace(/AI-Suggested Message/g, '')
                    .replace(/Regenerate/g, '')
                    .replace(/Edit in Template Editor/g, '')
                    .replace(/\u00a0/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim();

                cy.get('.editor-container > .form-control').then($el => {
                    const actual = ($el.val() || $el.text())
                        .replace(/\u00a0/g, ' ')
                        .replace(/\s+/g, ' ')
                        .trim();

                    cy.log('EXPECTED: ' + JSON.stringify(expected));
                    cy.log('ACTUAL: ' + JSON.stringify(actual));

                    expect(actual).to.contain(expected);
                });
            });

    }
modifyWhatsAppBody() {
    const messages = [
        'Hi, this is a friendly reminder that your payment is now due. Please make the payment at your earliest convenience.',
        'Hello, just a quick reminder that your payment is due. Kindly complete your payment at your earliest convenience.',
        'Hi, we wanted to remind you that your payment is currently due. Please arrange the payment when convenient.',
        'Dear Customer, this is a gentle reminder that your payment is due. Please make the payment as soon as possible.',
        'Hello, your payment is now due. Please take a moment to complete the payment at your convenience.'
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    cy.get('.editor-container > .form-control').scrollIntoView()
        .should('be.visible')
        .click({ force: true })
        .clear({ force: true })
        .then($el => {
            const input = $el[0];

            const dataTransfer = new DataTransfer();
            dataTransfer.setData('text/plain', randomMessage);

            const pasteEvent = new ClipboardEvent('paste', {
                bubbles: true,
                cancelable: true,
                clipboardData: dataTransfer
            });

            input.dispatchEvent(pasteEvent);

            input.value = randomMessage;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });

    return cy.wrap(randomMessage);
}
verifyWhatsAppBodyContains(text) {
    cy.get('.editor-container > .form-control').scrollIntoView()
        .should('be.visible')
        .invoke('val')
        .should('contain', text.trim());
}

    clickPreview() {

        cy.contains('Preview').scrollIntoView()
            .should('be.visible')
            .click({ force: true });

    }

    verifyWhatsAppPreview(text) {

        cy.contains('Preview').scrollIntoView().should('be.visible');
        cy.get('body').should('contain.text', text.trim());

    }

    enterUniqueTemplateName() {

        const templateNames = [
            'WAPaymentReminder',
            'WACustomerReminder',
            'WAUpcomingPayment',
            'WAPaymentDueNotification',
            'WAPaymentFollowUp'
        ];

        const randomTemplateName = templateNames[Math.floor(Math.random() * templateNames.length)];
        const uniqueTemplateName = `${randomTemplateName}_${Date.now()}`;

        cy.get('#templateName', { timeout: 10000 })
            .should('exist')
            .should('be.visible')
            .clear({ force: true })
            .type(uniqueTemplateName, { force: true });

        cy.log('Template Name: ' + uniqueTemplateName);
        cy.wait(1000);

        return cy.wrap(uniqueTemplateName);

    }

    clickCreateTemplateButton() {

        cy.get(".card-footer > .btn-secondary").contains('Create Template').scrollIntoView().should('be.visible').click({ force: true });

    }

    verifyWhatsAppTemplateCreated(templateName) {
   const campaignName = `Campaign${Date.now()}`;
   cy.get('#dltTemplateId').clear({ force: true }).type(campaignName, { force: true });
    cy.wait(2000);
      cy.get(".card-footer > .btn-secondary").contains('Create Template').scrollIntoView().should('be.visible').click({ force: true });
    cy.contains('Success!').should('be.visible');
    cy.contains(`The Template "${templateName}" has been created successfully.`).should('be.visible');

    }

    verifyModalClosedAndOnStrategyScreen() {

        cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible');

    }

    verifyOnDesignStrategyScreen() {

        cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible');

    }

    clickCancelTemplate() {

        cy.get('.card-footer > .btn-outline-primary').click({ force: true });

    }

    clearMandatoryFields() {

        cy.get('#templateName').should('be.visible').clear({ force: true });
        cy.get('.editor-container > .form-control').click({ force: true }).clear({ force: true });

    }

    clearWhatsAppBody() {

        cy.get('.editor-container > .form-control').scrollIntoView()
            .should('be.visible')
            .click({ force: true })
            .clear({ force: true });

    }

    verifyMandatoryFieldValidation() {

        cy.contains(/required|mandatory/i).should('be.visible');
        cy.contains('Create Communication Template').should('exist');

    }

    verifyWhatsAppBodyValidation() {

        cy.contains(/(body|message|content).*required|required.*(body|message|content)|cannot be empty/i)
            .scrollIntoView()
            .should('be.visible');
        cy.contains('Success!').should('not.exist');

    }
       selectwhatsappIfPresent() {
    cy.get('.align-center').then(($elements) => {
        const whatsapp = [...$elements].find(el =>
            el.innerText.includes('WhatsApp')
        );

        if (whatsapp) {
            cy.wrap(whatsapp).click({ force: true });
        }
    });
}
  

}

export default CreateWhatsAppTemplatePage;
