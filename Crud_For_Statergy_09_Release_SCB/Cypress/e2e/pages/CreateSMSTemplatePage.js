
class CreateSMSTemplatePage {

    navigateToSMSStrategy() {

        cy.contains('Collection Strategy').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.contains('Digital Strategies').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.get(':nth-child(4) > .actions > .d-flex > .action-icon-button').click({ force: true });
        cy.wait(2000);
        cy.get(':nth-child(2) > .dropdown-item').contains('Duplicate').click({ force: true });
        cy.wait(2000);
        cy.get('.timeline-list > :nth-child(2)').scrollIntoView().click({ force: true });
        cy.wait(2000);
    }
    
      clickCopyToTemplate() {
        cy.wait(2000);
        cy.window().then(win => {
        let clipboardText = '';

        cy.stub(win.navigator.clipboard, 'writeText')
            .callsFake(text => {
                clipboardText = text;
                return Promise.resolve();
            })
            .as('clipboardWrite');

        cy.stub(win.navigator.clipboard, 'readText')
            .callsFake(() => Promise.resolve(clipboardText));
    });
        cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView()
            .should('be.visible')
            .click({force:true});

    }

    verifyCopyToTemplateButtonVisible() {

        cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView()
            .should('be.visible');

    }

    verifyChannelTypeSMS() {

        cy.get('#channelType').should('contain.text', 'SMS');

    }

    verifyRecipientTypeCustomer() {

        cy.get(':nth-child(4) > .form-control-group > .form-select')
            .should('contain.text', 'Customer');

    }
verifySmsBodyPopulated() {

    cy.get('.editor-container > .form-control').scrollIntoView()
        .should('be.visible')
        .then($el => {
            const content = ($el.val() || $el.text()).trim();
            expect(content, 'SMS Template Body').to.not.be.empty;
        });

}

verifySmsBodyMatchesAIContent() {

    const clean = (s) => (s || '')
        .replace(/AI-Suggested Message/g, '')
        .replace(/Regenerate/g, '')
        .replace(/Edit in Template Editor/g, '')
        .replace(/Copy To Template/gi, '')   // <-- the missing one
        .replace(/\u00a0/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    cy.get(':nth-child(1) > .ai-message-preview')
        .invoke('text')
        .then(aiText => {
            const expected = clean(aiText);

            // Guard: fail clearly if the selector grabbed the wrong element
            expect(expected, 'AI suggested text').to.not.be.empty;
            expect(expected.length, 'AI suggested text length').to.be.greaterThan(20);

            cy.get('.editor-container > .form-control').then($el => {
                const actual = clean($el.val() || $el.text());

                cy.log('EXPECTED: ' + JSON.stringify(expected));
                cy.log('ACTUAL: ' + JSON.stringify(actual));

                expect(actual).to.contain(expected);
            });
        });

}
modifySmsBody() {
    const messages = [
        'Hi, this is a friendly reminder that your payment is now due. Please make the payment at your earliest convenience. Thank you for being a valued customer.',
        'Hello, just a quick reminder that your payment is due. Kindly complete your payment at your earliest convenience. We appreciate your continued business.',
        'Hi, we wanted to remind you that your payment is currently due. Please arrange the payment when convenient. Thank you for choosing us.',
        'Dear Customer, this is a gentle reminder that your payment is due. Please make the payment as soon as possible. We truly appreciate your business.',
        'Hello, your payment is now due. Please take a moment to complete the payment at your convenience. Thank you for being a valued customer.'
    ];

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    cy.window().then((win) => {
        return win.navigator.clipboard.writeText(randomMessage);
    });

    cy.get('.editor-container > .form-control')
        .click({ force: true })
        .then(($el) => {
            const input = $el[0];

            input.focus();

            const pasteEvent = new ClipboardEvent('paste', {
                bubbles: true,
                cancelable: true,
                clipboardData: new DataTransfer()
            });

            pasteEvent.clipboardData.setData('text/plain', randomMessage);

            input.dispatchEvent(pasteEvent);

            // Ensure Angular receives the updated value
            input.value = randomMessage;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });

    return cy.wrap(randomMessage);
}
    
    verifyCreateCommunicationTemplateScreen() {

    cy.contains('Create Communication Template').scrollIntoView()
        .should('exist');

}

    verifySmsBodyContains() {

   
    const templateId = `TMP${Date.now()}`;
    const templateName = `Payment Reminder ${Date.now()}`;

    cy.get('#dltTemplateId').should('exist').clear({ force: true }).type(templateId, { force: true });
    cy.wait(2000);
    cy.get('#templateName').should('exist').clear({ force: true }).type(templateName, { force: true });
    cy.wait(2000);
    cy.get('.card-footer > .btn-secondary').scrollIntoView().click({force:true});
    cy.wait(2000);
     return cy.wrap({
        templateId,
        templateName
    });
}

    

    verifySmsPreview(text) {

        cy.contains('Preview').scrollIntoView().should('be.visible');
        cy.get('body').should('contain.text', text.trim());

    }

    enterUniqueTemplateName() {

        const templateNames = [
            'SMSPaymentReminder',
            'SMSCustomerReminder',
            'SMSUpcomingPayment',
            'SMSPaymentDueNotification',
            'SMSPaymentFollowUp'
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

        cy.contains('Create Template').scrollIntoView().should('be.visible').click({ force: true });

    }

    verifySmsTemplateCreated(templateName) {

        cy.contains('Success!').should('be.visible');
        cy.contains(`The Template "${templateName}" has been created successfully.`)
            .should('be.visible');

    }

    verifyModalClosedAndOnStrategyScreen() {

        cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible');

    }

    verifyOnDesignStrategyScreen() {
        cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible');

    }

    
clickCancelTemplate() {

   cy.get('.card-footer > .btn-outline-primary').click({force:true});

}

    clearMandatoryFields() {

        cy.get('#templateName').should('be.visible').clear({ force: true });
        cy.get('.editor-container > .form-control').click({ force: true }).clear({ force: true });

    }

    clearSmsBody() {

         cy.get('.editor-container > .form-control').scrollIntoView()
            .should('be.visible')
            .click({ force: true })
            .clear({ force: true });

    }

    verifyMandatoryFieldValidation() {

        cy.contains(/required|mandatory/i).should('be.visible');
        cy.contains('Create Communication Template').should('exist');

    }

    verifySmsBodyValidation() {

        cy.contains(/(body|message|content).*required|required.*(body|message|content)|cannot be empty/i)
            .scrollIntoView()
            .should('be.visible');
        cy.contains('Success!').should('not.exist');

    }
    clickPreview() {

    cy.contains('Preview').scrollIntoView()
        .should('be.visible')
        .click({force:true});

}

  
    selectSMSIfPresent() {
    cy.get('.align-center').then(($elements) => {
        const sms = [...$elements].find(el =>
            el.innerText.includes('SMS')
        );

        if (sms) {
            cy.wrap(sms).click({ force: true });
        }
    });
}


}

export default CreateSMSTemplatePage;
