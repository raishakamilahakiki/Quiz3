class directoryPage {
  visit() {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  }
  typeUsername(username) {
    cy.get('input[name="username"]').type(username);
  }
  typePassword(password) {
    cy.get('input[name="password"]').type(password);
  }
  clickLogin() {
    cy.get('button[type="submit"]').click();
    cy.url().should("include", "/dashboard");
  }
  goToDirectory() {
    cy.get("aside").contains("Directory").click({ force: true });
    cy.url().should("include", "/directory");
  }
  interceptDirectory() {
    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/directory/employees?limit=14&offset=0').as('viewDirectory');
  }
  verifyintercept() {
    cy.wait("@viewDirectory").its("response.statusCode").should("eq", 200);
  }
  selectEmployeeName(searchKey, selectName) {
    cy.get("input[placeholder='Type for hints...']").type(searchKey);
    if (selectName) {
    cy.get("div.oxd-autocomplete-dropdown").should("be.visible");
    cy.contains("div.oxd-autocomplete-option", selectName).should("be.visible").click();
  }
  }
  selectJobTitle(jobTitle) {
    cy.get("div.oxd-select-wrapper").eq(0).click();
    cy.contains("div[role='option']", jobTitle).click();
    cy.get("button[type='submit']").click();
  }
  selectLocation(location) {
    cy.get("div.oxd-select-wrapper").eq(1).click();
    cy.contains("div[role='option']", location).click();
    cy.get("button[type='submit']").click();
  }
  clickSearch() {
    cy.get("button[type='submit']").click();
  }
  clickReset() {
    cy.get("button[type='reset']").click();
  }
  verifyResult(expectedName) {
    cy.get(".oxd-grid-item").should("be.visible");
    cy.contains(".orangehrm-directory-card-header", expectedName).should("be.visible");
  }
  verifyNoResult() {
    cy.contains(".oxd-text", "Invalid").should("be.visible");
  }
  verifyResultByJob(jobTitle) {
  cy.get("body").then(($body) => {
    if ($body.text().includes("No Records Found")) {
      cy.contains("No Records Found").should("be.visible");
    } else {
      cy.get(".oxd-select-text-input").should("contain.text", jobTitle);
    }
  });
}
  verifyResultByLocation(location) {
  cy.get("body").then(($body) => {
    if ($body.text().includes("No Records Found")) {
      cy.contains("No Records Found").should("be.visible");
    } else {
      cy.get(".oxd-select-text-input").should("contain.text", location);
    }
  });
}
  verifyReset() {
    cy.get("input[placeholder='Type for hints...']").should("have.value", "");
  }
  verifyAllResultsDisplayed() {
    cy.get(".oxd-grid-item").should("be.visible");
  }
}

export default new directoryPage();