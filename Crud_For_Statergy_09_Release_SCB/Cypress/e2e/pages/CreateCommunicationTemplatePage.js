import { tr } from "@faker-js/faker";

class CreateCommunicationTemplatePage {

  navigateToDigitalStrategies(){
    
        cy.contains('Collection Strategy').scrollIntoView().click({ force: true });
        cy.wait(2000);
        cy.contains('Digital Strategies').scrollIntoView().click({ force: true });
        cy.wait(5000);
        cy.get(':nth-child(3) > .actions > .d-flex > .action-icon-button').click({ force: true });
        cy.wait(2000);
        cy.get(':nth-child(2) > .dropdown-item').contains('Duplicate').click({ force: true });
    }

      clickCopyToTemplate() {
        cy.wait(2000);
        cy.contains(/Edit in Template Editor|Copy To Template/).scrollIntoView()
            .should('be.visible')
            .click({force:true});

    }
   

    verifyCreateCommunicationTemplateScreen() {

    cy.contains('Create Communication Template').scrollIntoView()
        .should('exist');

}
verifyChannelType(){
        cy.get("#channelType").should('contain.text', 'Email');

}



    verifyEmailSubjectPopulated() {

        cy.get('input')
            .filter(':visible')
            .filter('[placeholder*="Subject"], [name*="subject"]')
            .first()
            .should('be.visible')
            .invoke('val')
            .should('not.be.empty');

    }

modifyEmailSubject() {

    const subjects = [
        'Friendly Reminder: Your Upcoming Payment Is Due',
        'Gentle Reminder: Payment Due Soon',
        'Reminder: Your Payment Is Coming Due',
        'Friendly Reminder: Payment Due Date Approaching',
        'Gentle Reminder: Your Upcoming Payment',
        'Reminder: Upcoming Payment Requires Attention',
        'Friendly Reminder: Please Review Your Upcoming Payment'
    ];

    const randomSubject =
        subjects[Math.floor(Math.random() * subjects.length)];

    // Update Subject
    cy.get('#subject', { timeout: 10000 })
        .should('exist')
        .should('be.visible')
        .clear({ force: true })
        .type(randomSubject, { force: true });

    cy.log('Updated Subject: ' + randomSubject);

    cy.wait(2000);

    const templateNames = [
        'PaymentReminder',
        'CustomerPaymentReminder',
        'UpcomingPayment',
        'PaymentDueNotification',
        'FriendlyPaymentReminder',
        'PaymentFollowUp',
        'CustomerReminder'
    ];

    const randomTemplateName =
        templateNames[Math.floor(Math.random() * templateNames.length)];

    const uniqueTemplateName =
        `${randomTemplateName}_${Date.now()}`;

    // Update Template Name
    cy.get('#templateName', { timeout: 10000 })
        .should('exist')
        .should('be.visible')
        .clear({ force: true })
        .type(uniqueTemplateName, { force: true });

    cy.log('Template Name: ' + uniqueTemplateName);

    cy.wait(2000);
    cy.contains('Create Template').scrollIntoView().should('be.visible').click({ force: true });
    cy.contains('Success!').should('be.visible');
    cy.contains(`The Template "${uniqueTemplateName}" has been created successfully.`)
        .should('be.visible');
    

}

modifyTemplateBody() {

    cy.get('.tiptap')
        .should('be.visible')
        .click()
        .type(' Updated template body');

}

clickPreview() {

    cy.contains('Preview').scrollIntoView()
        .should('be.visible')
        .click({force:true});

}

verifyPreview() {

    cy.contains('Preview').scrollIntoView()
        .should('be.visible');

}

clickCreateTemplate() {
    const templateNames = [
        'PaymentReminder',
        'CustomerPaymentReminder',
        'UpcomingPayment',
        'PaymentDueNotification',
        'FriendlyPaymentReminder',
        'PaymentFollowUp',
        'CustomerReminder'
    ];

    const randomTemplateName =
        templateNames[Math.floor(Math.random() * templateNames.length)];

    const uniqueTemplateName =
        `${randomTemplateName}_${Date.now()}`;

    // Update Template Name
    cy.get('#templateName', { timeout: 10000 })
        .should('exist')
        .should('be.visible')
        .clear({ force: true })
        .type(uniqueTemplateName, { force: true });

    cy.log('Template Name: ' + uniqueTemplateName);

    cy.wait(2000);
    cy.contains('Create Template').scrollIntoView().should('be.visible').click({ force: true });

 

}

verifyTemplateCreated() {
    
    
    cy.contains('Create Communication Template')
        .should('not.be.visible');

}

clickCancelTemplate() {

   cy.get('.card-footer > .btn-outline-primary').click({force:true});

}
savetemplate(){
    cy.contains('Create Template').scrollIntoView().should('be.visible').click({ force: true });

}
verifyCommunicationTemplateClosed() {

    cy.contains('Create Communication Template')
        .should('not.be.visible');

}

clearMandatoryFields() {

    cy.get("#subject").clear();
    cy.wait(2000);
    cy.get('.tiptap').click().clear();

}

clearSubjectLine() {

    cy.get("#subject")
        .should('be.visible')
        .clear();

}

clearTemplateBody() {

 cy.get('.editor-container').scrollIntoView()
        .should('be.visible')
        .clear();

}

verifyMandatoryFieldValidation() {

    cy.contains(/required|mandatory/i).scrollIntoView().should('be.visible');

}

verifySubjectValidation() {

    cy.contains(/subject.*required|required.*subject/i).scrollIntoView()
        .should('be.visible');

}


verifyBodyValidation() {

    cy.contains(/body.*required|required.*body/i).scrollIntoView()
        .should('be.visible');

}
  
generateRandomEmailBody() {

    const openings = [
        'We hope you are doing well.',
        'We hope you are having a good day.',
        'We wanted to reach out with a quick reminder.',
        'This is a friendly reminder regarding your account.',
        'We are writing to remind you about your upcoming payment.'
    ];

    const paymentMessages = [
        'This is a friendly reminder that your upcoming payment is due soon.',
        'Your payment is approaching its due date.',
        'We wanted to remind you that your payment is coming due.',
        'This is a courtesy reminder regarding your upcoming payment.',
        'Your upcoming payment is due shortly.'
    ];

    const alreadyPaidMessages = [
        'If you have already completed the payment, please disregard this message.',
        'If the payment has already been made, no further action is required.',
        'If you have already submitted your payment, kindly ignore this notification.',
        'If your payment has already been completed, please disregard this reminder.'
    ];

    const paymentActions = [
        'You can review your account or make the payment using the link below.',
        'You can access your account and complete the payment using the link below.',
        'Please use the link below to view your account or complete the payment.',
        'The payment can be completed through the link provided below.'
    ];

    const closingMessages = [
        'We appreciate your prompt attention.',
        'Thank you for taking care of this promptly.',
        'We appreciate your timely response.',
        'Thank you for your attention to this matter.'
    ];

    const helpMessages = [
        'If you have any questions, we are here to help.',
        'Please feel free to contact us if you need any assistance.',
        'Our team is available should you require any help.',
        'If you need further assistance, please do not hesitate to reach out.'
    ];

    const random = array =>
        array[Math.floor(Math.random() * array.length)];

    const emailBody =
        `Dear Customer,

${random(openings)} ${random(paymentMessages)} ${random(alreadyPaidMessages)} ${random(paymentActions)}

Pay Now: [Payment Link]

${random(closingMessages)} ${random(helpMessages)}

Best regards,
Your Account Team`;

    cy.log('Generated Email Body:');
    cy.log(emailBody);

   

    cy.wait(2000);

    const templateNames = [
        'PaymentReminder',
        'CustomerPaymentReminder',
        'UpcomingPayment',
        'PaymentDueNotification',
        'FriendlyPaymentReminder',
        'PaymentFollowUp',
        'CustomerReminder'
    ];

    const randomTemplateName =
        templateNames[Math.floor(Math.random() * templateNames.length)];

    const uniqueTemplateName =
        `${randomTemplateName}_${Date.now()}`;

    // Update Template Name
    cy.get('#templateName', { timeout: 10000 })
        .should('exist')
        .should('be.visible')
        .clear({ force: true })
        .type(uniqueTemplateName, { force: true });

    cy.log('Template Name: ' + uniqueTemplateName);

    cy.wait(2000);
    cy.contains('Create Template').scrollIntoView().should('be.visible').click({ force: true });
    cy.contains('Success!').should('be.visible');
    cy.contains(`The Template "${uniqueTemplateName}" has been created successfully.`)
        .should('be.visible');
    
 return emailBody;
}

}

export default CreateCommunicationTemplatePage;