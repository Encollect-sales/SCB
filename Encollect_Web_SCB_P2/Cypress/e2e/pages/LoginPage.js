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

    // Wait for company dropdown
    cy.get(".ng-option-label", { timeout: 10000 })
      .should("have.length.greaterThan", 0)
      .and("be.visible");

    cy.wait(2000);
  }

  clickcompanyname() {

    cy.get(".ng-option-label", { timeout: 10000 })
      .first()
      .should("be.visible")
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

    cy.get(".btn-success")
      .should("be.visible")
      .click();

    cy.wait(10000);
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
     cy.wait(2000);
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
}

export default LoginPage;