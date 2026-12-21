import "cypress-real-events/support";
class DigitalStrategiesPage {

    constructor(locators) {
        this.locators = locators;
    }

    navigateToDigitalStrategies() {
        cy.wait(5000);
        cy.contains('Collection Strategy').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.contains('Digital Strategies').scrollIntoView().click({ force: true });
        cy.wait(2000);
    }


    verifyToneEditIconVisible() {
        cy.wait(5000);
        cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button').click({force:true});
        cy.wait(5000);
        cy.get(':nth-child(2) > .dropdown-item').contains("Duplicate").click({force:true});
        cy.wait(2000);
        cy.get(this.locators.toneEditIcon).should('be.visible');
    }

    selectcampaign(){
        cy.wait(5000);
        cy.get(':nth-child(5) > .actions > .d-flex > .action-icon-button').click({force:true});
        cy.wait(5000);
        cy.get(':nth-child(2) > .dropdown-item').contains("Duplicate").click({force:true});
        cy.wait(2000);
        cy.get(this.locators.toneEditIcon).should('be.visible');
    }
    verifyToneFieldEditable() {
        cy.get(this.locators.toneEditIcon).scrollIntoView().should('be.visible').click({force:true});
        cy.wait(2000);
        cy.get(this.locators.toneDropdown).scrollIntoView().should('be.visible').and('not.be.disabled');
    }

    verifyToneDropdownValues() { 
       cy.get(this.locators.toneDropdown) .should('be.visible') .find('option') .then(options => { const values = [...options].map(option => option.textContent.trim()); expect(values).to.include('Soft'); expect(values).to.include('Moderate'); expect(values).to.include('Firm'); expect(values).to.include('Legal'); });

    }
    clickToneEditIcon() { 
        cy.wait(2000);
        cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button').click({force:true});
        cy.wait(2000);
        cy.get(':nth-child(2) > .dropdown-item').contains("Duplicate").click({force:true});
        cy.wait(2000);
        cy.get(this.locators.toneEditIcon).click({ force: true }); 
    }

    selectTone(tone) { 
        cy.get(this.locators.toneDropdown) .select(tone); 
    }
    verifySelectedTone(tone) {

    cy.get(this.locators.selectedtonedropdown).find('option:selected').invoke('text')
        .then(selectedTone => {

            expect(selectedTone.trim()).to.equal(tone);

        });

    }
    getToneValues() {
         cy.wait(2000);
        cy.get(':nth-child(1) > .actions > .d-flex > .action-icon-button').click({force:true});
        cy.wait(2000);
        cy.get(':nth-child(2) > .dropdown-item').contains("Duplicate").click({force:true});
        cy.wait(2000);
        cy.get(this.locators.toneEditIcon).click({force:true});
        cy.wait(2000);
    return cy.get(this.locators.toneDropdown)
        .then(dropdowns => {

            return [...dropdowns].map(dropdown => {
                return dropdown.value;
            });

        });

}

selectToneForStep(stepIndex, tone) {
    

    cy.get(this.locators.toneDropdown).eq(stepIndex).select(tone);

}

verifyStepTone(stepIndex, tone) {

    cy.get(this.locators.toneDropdown).eq(stepIndex).find('option:selected').invoke('text')
        .then(selectedTone => {

            expect(selectedTone.trim()).to.equal(tone);

        });

}

verifyOtherStepsUnchanged(originalTones, changedIndex) {

    cy.get(this.locators.toneDropdown)
        .then(dropdowns => {

            [...dropdowns].forEach((dropdown, index) => {

                if (index !== changedIndex) {

                    expect(dropdown.value)
                        .to.equal(originalTones[index]);

                }

            });

        });

}
 
verifyAIMessageRegenerated() {

    cy.get('.msg-preview-box.mb-3').should('be.visible').invoke('text')
        .then(originalText => {

            const originalMessage = originalText
                .replace('AI-Suggested Message', '')
                .replace('Regenerate', '')
                .replace('Edit in Template Editor', '')
                .replace(/\s+/g, ' ')
                .trim();

            cy.contains('Regenerate')
                .click({ force: true });

            cy.wait(2000);

            cy.get('.msg-preview-box.mb-3')
                .should('be.visible')
                .invoke('text')
                .then(updatedText => {

                    const updatedMessage = updatedText
                        .replace('AI-Suggested Message', '')
                        .replace('Regenerate', '')
                        .replace('Edit in Template Editor', '')
                        .replace(/\s+/g, ' ')
                        .trim();

                    cy.log('Original: ' + originalMessage);
                    cy.log('Updated: ' + updatedMessage);

                    expect(updatedMessage).to.not.equal(originalMessage);
                });
        });
}

saveStrategy() {
    cy.get(this.locators.tickmark).click({force:true});
    cy.wait(2000);
    const randomName = `Campaign Insights${Math.floor(Math.random() * 10000)}`;
    cy.get(this.locators.DigitalStrategyName).clear().type(randomName);
    cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible').click({ force: true });
    cy.wait(2000);

}
save() {
  
    const randomName = `Campaign Insights${Math.floor(Math.random() * 10000)}`;
    cy.get(this.locators.DigitalStrategyName).clear().type(randomName);
    cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible').click({ force: true });
    cy.wait(2000);

}

verifyStrategySaved() {
    cy.contains('Success').should('be.visible');

}
 
 
attemptSelectInvalidTone() {
    cy.get(this.locators.toneDropdown)
        .first()
        .then($el => {
            $el[0].value = 'InvalidTone';
        })
        .trigger('change', { force: true });
}

verifyInvalidToneRejected() {
    cy.get(this.locators.toneDropdown)
        .first()
        .find('option:selected')
        .invoke('text')
        .then(selectedTone => {
            expect(['Soft', 'Moderate', 'Firm', 'Legal']).to.include(selectedTone.trim());
        });
}

attemptSaveWithInvalidTone() {
    this.attemptSelectInvalidTone();
    cy.get(this.locators.tickmark).click({ force: true });
}
verifyValidationErrorDisplayed() {
    cy.contains("Warning!").should('be.visible');
}

generateAIStrategy() {
      cy.get(this.locators.tickmark).click({force:true});
    cy.wait(2000);
    const randomName = `Campaign Insights${Math.floor(Math.random() * 10000)}`;
    cy.get(this.locators.DigitalStrategyName)
    .type(randomName);
    cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible').click({ force: true });
    cy.wait(2000);

}

getStrategyRowCount() {
   cy.get('.timeline-list')
    .children()
    .then($items => {

        const count = $items.length;

        cy.log(`Total items: ${count}`);

        for (let i = 1; i <= count; i++) {
            cy.get(`.timeline-list > :nth-child(${i})`)
                .should('exist');
        }

    });
}

verifyDeleteIconCountMatchesRows() {

    cy.get(this.locators.strategyRow).then(rows => {

        cy.get('.action > .red').should('have.length', rows.length);

    });

}

deleteStrategyRow() {
    cy.get(":nth-child(3) > .action > .red").scrollIntoView().click({ force: true });
    cy.wait(2000);
   cy.get('#confirm-dialog-okay').contains('Delete').scrollIntoView().click({force:true});
    cy.wait(2000);
    const randomName = `Campaign Insights${Math.floor(Math.random() * 10000)}`;
    cy.get(this.locators.DigitalStrategyName)
    .type(randomName);
    cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible').click({ force: true });
    cy.wait(2000);

}

verifyRowCount(expectedCount) {
    cy.get(".active > .action > .red").should('have.length', expectedCount);
}

deleteRow() {
    cy.get('.timeline-list > .timeline-item').first().find('.action > .red').click({ force: true });
  cy.wait(2000);
  cy.contains('Delete Strategy Step?', { timeout: 10000 }).should('be.visible');
  cy.get('#confirm-dialog-okay').contains('Delete').click();
}
getAllRowsData() {
    return cy.get(this.locators.strategyRow).then(rows => {
        return [...rows].map(row => {
            const $row = Cypress.$(row);
            return {
                channel: $row.find(this.locators.channelDropdown).val(),
                tone: $row.find(this.locators.toneDropdown).val()
            };
        });
    });
}

verifyRemainingRowsData(originalData, deletedIndex) {
    const remaining = originalData.filter((_, i) => i !== deletedIndex);
    cy.get(this.locators.strategyRow).then(rows => {
        [...rows].forEach((row, i) => {
            const $row = Cypress.$(row);
            expect($row.find(this.locators.channelDropdown).val()).to.equal(remaining[i].channel);
            expect($row.find(this.locators.toneDropdown).val()).to.equal(remaining[i].tone);
        });
    });
}

verifyAISuggestedMessagePanelVisible() {
    cy.get('.row > :nth-child(2) > :nth-child(1)').should('be.visible');
}

verifyNoApplicationError() {
    cy.get('body').should('be.visible');
    cy.contains(/error|exception/i).should('not.exist');
}

reopenDigitalStrategies() {
    cy.reload();
    cy.wait(2000);
    this.navigateToDigitalStrategies();
}

verifyAddStrategyDayButtonVisible() {
    cy.get(this.locators.addStrategyDayButton).scrollIntoView().should('be.visible');
}

clickAddStrategyDay() {
    cy.get(this.locators.addStrategyDayButton).scrollIntoView().click({ force: true });
    cy.wait(1000);
}
verifyDeleteIconCountMatchesRows() {

    cy.get('.timeline-list > *').then(rows => {

        const rowCount = rows.length;

        cy.log(`Total strategy rows: ${rowCount}`);

     
    });

}

verifyNewStrategyRowWithThreeSelects() {

    cy.get('.timeline-list > .timeline-item')
        .then(rows => {

            const originalCount = rows.length;

            cy.log(`Original strategy rows: ${originalCount}`);

            cy.contains('Add Strategy Day')
                .click({ force: true });

            cy.get('.timeline-list > .timeline-item')
                .should('have.length', originalCount + 1)
                .last()
                .find('select')
                .should('have.length', 3);

        });

}

verifyLastRowEditable() {
    cy.get(this.locators.strategyRow).last().within(() => {
        cy.get(this.locators.dayDropdown).should('not.be.disabled');
        cy.get(this.locators.channelDropdown).should('not.be.disabled');
        cy.get(this.locators.toneDropdown).should('not.be.disabled');
    });
}



verifyNewRowIsLastInList() {
    cy.get(this.locators.strategyRow).then(rows => {
        cy.get(this.locators.strategyRow).eq(rows.length - 1).should('be.visible');
    });
}

deleteStrategyRowsSequentially(count) {
    for (let i = 0; i < count; i++) {
        this.deleteStrategyRow(0);
    }
}

deleteAllStrategyRows() {
    cy.get(this.locators.strategyRow).then(rows => {
        const total = rows.length;
        for (let i = 0; i < total; i++) {
            this.deleteStrategyRow(0);
        }
    });
}

verifyNewRowAdded(originalCount) {
    cy.get(this.locators.strategyRow).should('have.length', originalCount + 1);
}


verifyNewStrategyRowIsEditable() {

    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('select')
        .should('have.length', 3)
        .each($select => {
            cy.wrap($select)
                .should('be.visible')
                .and('not.be.disabled');
        });

}

addMultipleStrategyRows(count) {

    for (let i = 0; i < count; i++) {

        cy.contains('Add Strategy Step').click({ force: true });

    }

}

verifyMultipleStrategyRowsAdded(originalCount, addedCount) {

    cy.get('.timeline-list > .timeline-item').should('have.length', originalCount + addedCount);

}


getStrategyRowCount() {

    return cy.get('.timeline-list > .timeline-item').should('exist').its('length');

}

addMultipleStrategyDays(count) {

    for (let i = 0; i < count; i++) {

        cy.contains('Add Strategy Day').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.get('.timeline-list > .timeline-item').last().find('select').should('have.length', 3)
            .then($selects => {
                cy.wrap($selects.eq(0))
                    .find('option')
                    .then($options => {

                        const options = [...$options]
                            .map(option => option.value)
                            .filter(value => value);

                        const randomValue =
                            options[Math.floor(Math.random() * options.length)];

                        cy.wrap($selects.eq(0))
                            .select(randomValue);
                    });
            });

        // Wait for Select 2 to get populated
        cy.get('.timeline-list > .timeline-item').last().find('select').eq(1).should('be.visible').find('option')
            .should($options => {
                const validOptions = [...$options]
                    .filter(option => option.value);

                expect(validOptions.length).to.be.greaterThan(0);
            })
            .then($options => {

                const options = [...$options]
                    .map(option => option.value)
                    .filter(value => value);

                const randomValue =
                    options[Math.floor(Math.random() * options.length)];

                cy.get('.timeline-list > .timeline-item').last().find('select').eq(1).select(randomValue);
            });

        cy.wait(500);

      
        cy.get('.timeline-list > .timeline-item')
            .last()
            .find('select')
            .eq(2)
            .should('be.visible')
            .find('option')
            .should($options => {
                const validOptions = [...$options]
                    .filter(option => option.value);

                expect(validOptions.length).to.be.greaterThan(0);
            })
            .then($options => {

                const options = [...$options]
                    .map(option => option.value)
                    .filter(value => value);

                const randomValue =
                    options[Math.floor(Math.random() * options.length)];

                cy.get('.timeline-list > .timeline-item')
                    .last()
                    .find('select')
                    .eq(2)
                    .select(randomValue);
            });

        cy.wait(500);

       
        cy.get('.timeline-list > .timeline-item')
            .last()
            .find('.action > .green')
            .should('be.visible')
            .click({ force: true });

        cy.wait(1500);
    }
}

verifyRowCount(expectedCount) {

    cy.get('.timeline-list > .timeline-item')
        .should('have.length', expectedCount);

}

clickAddStrategyDay() {
       cy.wait(2000);
        cy.get(this.locators.addStrategyDayButton).scrollIntoView().should('be.visible').click({ force: true });

    }

   verifyDayDropdownVisible() {

    cy.get('.timeline-list > .timeline-item').last().find('.ng-pristine').first().should('be.visible');

}
  openDayDropdown() {

    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.ng-pristine')
        .first()
        .should('be.visible');

}



   verifyDayDropdownOptions() {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.ng-pristine')
        .first()
        .find('option')
        .then($options => {

            const actualOptions = [...$options]
                .map(option => option.textContent.trim())
                .filter(text => text !== '--Select--');

            const expectedOptions = Array.from(
                { length: 20 },
                (_, index) => `Day ${index + 1}`
            );

            expect(actualOptions).to.deep.equal(expectedOptions);
        });
}


selectDay(day) {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('select')
        .first()
        .select(day, { force: true })
        .should('contain', day);
}

verifySelectedDay(day) {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('select')
        .first()
        .find('option:selected')
        .should('have.text', day);
}

verifyChannelDropdownVisible() {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-center > .ng-untouched')
        .should('be.visible');
}

verifyChannelDropdownOptions() {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-center > .ng-untouched')
        .first()
        .find('option')
        .then($options => {

            const actualOptions = [...$options]
                .map(option => option.textContent.trim())
                .filter(text => text !== '--Select--');

            const expectedOptions = [
                'WhatsApp',
                'SMS',
                'Email',
                'AI Call'
            ];

            expect(actualOptions).to.deep.equal(expectedOptions);
        });
}

selectChannel(channel) {
    cy.get('.timeline-list > .timeline-item').last().find('.align-center > .ng-untouched').first().select(channel, { force: true });
}

verifySelectedChannel(channel) {
    cy.get('.timeline-list > .timeline-item').last().find('.align-center > .ng-untouched').first().find('option:selected').should('have.text', channel);
}

selectChannel(channel) {
    cy.get('.timeline-list > .timeline-item').last().find('.align-center > .ng-untouched').first().select(channel, { force: true });
}

verifySelectedChannel(channel) {
    cy.get('.timeline-list > .timeline-item').last().find('.align-center > .ng-untouched').first().find('option:selected').should('have.text', channel);
}

verifyToneDropdownVisible() {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-right > .ng-untouched')
        .first()
        .should('be.visible');
}

verifyToneDropdownOptions() {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-right > .ng-untouched')
        .first()
        .find('option')
        .then($options => {

            const actualOptions = [...$options]
                .map(option => option.textContent.trim())
                .filter(text => text !== '--Select--');

            const expectedOptions = [
                'Soft',
                'Moderate',
                'Firm',
                'Legal'
            ];

            expect(actualOptions).to.deep.equal(expectedOptions);
        });
}

verifyToneDropdownVisible() {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-right > .ng-untouched')
        .first()
        .should('be.visible');
}

selectChannel(channel) {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-center > .ng-untouched')
        .first()
        .select(channel, { force: true });
}

verifySelectedChannel(channel) {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-center > .ng-untouched')
        .first()
        .find('option:selected')
        .should('have.text', channel);
}

selectChannel(channel) {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-center > .ng-untouched')
        .first()
        .select(channel, { force: true });
}

verifySelectedChannel(channel) {
    cy.get('.timeline-list > .timeline-item')
        .last()
        .find('.align-center > .ng-untouched')
        .first()
        .find('option:selected')
        .should('have.text', channel);
}

selectTone(tone) {
    cy.get('.timeline-list > .timeline-item')
        .find('.align-right > .ng-untouched')
        .select(tone, { force: true });
}

verifySelectedTone(tone) {
    cy.get('.timeline-item')
        .find('.align-right > .ng-untouched')
        .find('option:selected')
        .invoke('text')
        .then(selectedTone => {
            expect(selectedTone.trim()).to.equal(tone.trim());
        });
}

verifySaveStrategyDisabled() {
    cy.contains('Duplicate Strategy').scrollIntoView().should('be.visible') .and('be.disabled');
}



get aiMessage() {
    return cy.get('.msg-preview-box').first();   
}

// getAiMessage() {
//     return cy.get('.row > :nth-child(2) > :nth-child(1)')
//         .should('contain.text', 'We noticed')   // or another stable phrase
//         .invoke('text')
//         .then((text) =>
//             text
//                 .replace(/AI-Suggested Message/g, '')
//                 .replace(/Regenerate/g, '')
//                 .replace(/Copy To Template/g, '')
//                 .replace(/Edit in Template Editor/g, '')
//                 .replace(/\u00a0/g, ' ')
//                 .replace(/\s+/g, ' ')
//                 .trim()
//         );
// }

verifyAiMessageChangedFrom(previous) {
    this.aiMessage.should($el => {
        expect($el.text().trim()).to.not.equal(previous);
    }, { timeout: 15000 });
}

addStrategyRow(day = 'Day 1', channel = 'SMS', tone = 'Soft') {

    cy.contains('button', 'Add Strategy Day').scrollIntoView().click({ force: true });
    cy.wait(2000);
    cy.get('.timeline-list > .timeline-item')
        .last()
        .within(() => {
            cy.get('select').eq(0).select(day, { force: true });
            cy.get('select').eq(1).select(channel, { force: true });     
            cy.get('select').eq(2).select(tone, { force: true });

        });

    cy.wait(1000);
}
deleteAllStrategyRows() {

    const deleteRows = () => {

        cy.get('.timeline-list > .timeline-item').then($rows => {

            if ($rows.length > 1) {

                cy.get('.timeline-list > .timeline-item').first().find('.action > .red').click({ force: true });
                cy.wait(2000);
                cy.get('#confirm-dialog-okay').contains('Delete').click({ force: true });
                cy.wait(2000);
                deleteRows();
            }

        });

    };

    deleteRows();

    cy.get('.timeline-list > .timeline-item').should('have.length', 1);
}

cleanMessage(text) {
    return text
        .replace(/AI-Suggested Message/g, '')
        .replace(/Regenerate/g, '')
        .replace(/Copy To Template/g, '')
        .replace(/Edit in Template Editor/g, '')
        .replace(/\u00a0/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

getAiMessage() {
    return cy.get('.row > :nth-child(2) > :nth-child(1)')
        .should(($el) => {
            expect(this.cleanMessage($el.text())).to.not.be.empty;
        })
        .invoke('text')
        .then((text) => this.cleanMessage(text));
}

// Retries until the message differs from the old one (or times out)
verifyAiMessageChangedFrom(oldMessage) {
    cy.get('.row > :nth-child(2) > :nth-child(1)', { timeout: 20000 })
        .should(($el) => {
            const current = this.cleanMessage($el.text());
            expect(current).to.not.be.empty;
            expect(current).to.not.equal(oldMessage);
        });
}
}

export default DigitalStrategiesPage;

