import { getBaseUrl } from '../utils/configUtils';
 
class LoginPage {
  constructor(locators) {
    this.locators = locators;
  }
 
  visit() {
    return getBaseUrl().then((baseUrl) => {
      cy.visit(baseUrl);
    });
  }
 
  fillcompanyname(companyName) {
 
    if (!companyName) {
      throw new Error("Company name is required");
    }
 
    cy.get(this.locators.companynameInput)
      .should("be.visible")
      .type(companyName);
 
    // Wait until dropdown appears
    cy.get(".ng-option-label")
      .should("have.length.greaterThan", 0);
 
    cy.wait(2000);
  }
 
  clickcompanyname() {
    cy.get('.ng-option-label')
        .should('have.length.greaterThan', 0)
        .first()
        .click({ force: true });

    cy.wait(2000);
}
 
  fillUsername(username) {
 
    cy.get(this.locators.usernameInput)
      .should("be.visible")
      .type(username);
 
    cy.wait(2000);
  }
 
  fillPassword(password) {
 
    cy.get(this.locators.passwordInput)
      .should("be.visible")
      .type(password);
 
    cy.wait(1000);
  }
 
  submit() {
 
    cy.get(this.locators.signinButton)
      .should("be.visible")
      .click();
 
    cy.wait(2000);
  }
 
  enterotp() {
 
    cy.get("#otp-input")
      .should("be.visible")
      .type("560062");
    cy.wait(2000);
    cy.get(".btn-success").click();
 
    cy.wait(20000);
  }
 
  verifyLoginSuccess() {
 
    cy.get(this.locators.dashboard)
      .should("be.visible");
  }
 
  login(companyName, username, password) {
 
    this.visit();
 
    this.fillcompanyname(companyName);
 
    this.clickcompanyname();
 
    this.fillUsername(username);
 
    this.fillPassword(password);
 
    this.submit();
 
    this.enterotp();
  }
 
  logout() {
 
    cy.get(this.locators.profile)
      .should("be.visible")
      .click();
 
    cy.get(this.locators.logoutButton)
      .should("be.visible")
      .click();
  }
  
BL017_VerifyBlacklistedUserLoginRestriction() {

    // Open login page
    this.visit();

    // Select company using existing login flow
    this.fillcompanyname('ENCollect');
    this.clickcompanyname();

    // Enter blacklisted Agency User credentials
    this.fillUsername('testvapt@yopmail.com');
    this.fillPassword('123@asAS');

    // Click Sign In
    this.submit();

    // Verify access restriction message
    cy.get('.toast-message')
        .should('be.visible')
        .and(
            'contain.text',
            'Your access has been restricted. Please contact your administrator.'
        );
}


loginRestoredAgencyUser(username, password) {
    this.visit();

    // Select the company using the existing login-page method
    this.fillcompanyname('ENCollect');
    this.clickcompanyname();

    // Enter restored Agency User credentials
    this.fillUsername(username);
    this.fillPassword(password);

    // Submit login
    this.submit();
    cy.get("#otp-input")
      .should("be.visible")
      .type("560062");
    cy.wait(2000);
    cy.get(".btn-success").click();
 
    cy.wait(20000);

    // Verify the restricted-access message is not displayed
    cy.get('body', { timeout: 15000 }).should(($body) => {
        expect($body.text()).not.to.include(
            'Your access has been restricted. Please contact your administrator.'
        );
    });
}

}
 
export default LoginPage;
 