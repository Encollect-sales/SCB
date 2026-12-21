class DigitalCampaignPage {

    
    verifyCopyToTemplateButton() {

    cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView().should('be.visible');

    }
    navigateToDigitalStrategies(){
    
        cy.contains('Collection Strategy').scrollIntoView().click({ force: true });
        cy.wait(5000);
        cy.contains('Digital Strategies').scrollIntoView().click({ force: true });
        cy.wait(5000);
        cy.get(':nth-child(3) > .actions > .d-flex > .action-icon-button').click({ force: true });
        cy.wait(5000);
        cy.get(':nth-child(2) > .dropdown-item').contains('Duplicate').click({ force: true });
    }

    clickCopyToTemplate() {
        cy.wait(2000);
        cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView()
            .should('be.visible')
            .click({force:true});

    }

    verifyCommunicationTemplatePopup() {

        cy.contains('Create Communication Template').scrollIntoView()
            .should('exist');

    }



    verifyChannelTypeEmail() {

        cy.get("#channelType").should('contain.text', 'Email');

    }


    verifyRecipientTypeCustomer() {
    cy.get(":nth-child(4) > .form-control-group > .form-select").should('contain.text', 'Customer');
}



    verifyEmailSubjectPopulated() {

        cy.get('input')
            .should('be.visible')
            .invoke('val')
            .should('not.be.empty');

    }



    verifyEmailBodyPopulated() {

        cy.get('.tiptap').scrollIntoView()
            .should('be.visible')
            .should('not.be.empty');

    }



    verifyEmailSignaturePopulated() {

        cy.get('.editor-container').scrollIntoView().should('be.visible').should('not.be.empty');

    }

verifyBodyMatchesAIContent() {

    const normalize = (text) =>
        text
            .replace(/\u00a0/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

    // Wait until the AI message is rendered (retries instead of a fixed wait)
    cy.get('.row > :nth-child(2) > :nth-child(1)')
        .should('contain.text', 'Dear Customer')
        .invoke('text')
        .then((aiBody) => {

            // Clean the AI text: remove labels and button captions
            const expectedBody = normalize(
                aiBody
                    .replace(/AI-Suggested Message/g, '')
                    .replace(/Regenerate/g, '')
                    .replace(/Subject:.*?(?=Dear Customer,)/s, '')
                    .replace(/Edit in Template Editor/g, '')
                    .replace(/Copy To Template/g, '')
            );

            // Click the button only after the text has been captured
            cy.contains(/Edit in Template Editor|Copy To Template/)
                .scrollIntoView()
                .click({ force: true });

            // Read the paragraph in the template editor
            cy.contains('p', 'Dear Customer')
                .invoke('text')
                .then((templateBody) => {

                    const actualBody = normalize(templateBody);

                    cy.log('EXPECTED: ' + JSON.stringify(expectedBody));
                    cy.log('ACTUAL: ' + JSON.stringify(actualBody));

                    expect(actualBody).to.equal(expectedBody);
                });
        });
}

    // verifyBodyMatchesAIContent() {

    //     cy.get('.row > :nth-child(2) > :nth-child(1)')
    //         .invoke('text')
    //         .then((aiBody) => {

    //             cy.get('.tiptap')
    //                 .then((templateBody) => {

    //                     expect(templateBody.trim())
    //                         .to.equal(aiBody.trim());

    //                 });

    //         });

    // }


    closeCommunicationTemplatePopup() {

        cy.get(".card-footer > .btn-outline-primary")
            .click({force:true});

    }



    clickCopyToTemplateForRow(rowNumber) {

        cy.get('.timeline-list > :nth-child(2)').click({force:true});
        cy.wait(2000);
        cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView()
            .should('be.visible')
            .click({force:true});

    }


    verifyCopyToTemplateUnavailable(rowNumber) {

        cy.get('.timeline-list > :nth-child(2)').click({force:true});
        cy.wait(2000);
        cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView().should('be.visible').click({force:true});
      cy.get('modal-container.modal.show')
    .should('be.visible')
    .within(() => {
        cy.contains('Copy To Template').should('not.exist');
    });
       
    }


    verifySubjectFieldExists() {

        cy.get('input').should('exist');

    }


    verifyBodyFieldExists() {

        cy.get('.editor-container')
            
            .should('exist');

    }

      selectEmailIfPresent() {
    cy.get('.align-center').then(($elements) => {
        const email = [...$elements].find(el =>
            el.innerText.includes('Email')
        );

        if (email) {
            cy.wrap(email).click({ force: true });
        }
    });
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

export default DigitalCampaignPage;