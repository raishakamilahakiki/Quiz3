import dataLogin from '../fixtures/dataLogin.json'
import forgotPasswordPage from '../support/pageObjects/forgotPasswordPage.js'

describe("Forgot Password OrangeHRM with intercept and POM", () => {
  const forgotPage = forgotPasswordPage;

  beforeEach(() => {
    forgotPage.visit();
    forgotPage.clickForgotPassword();
  });

  it("TC-001 User try to reset password with valid username", () => {
   forgotPage.typeUsername(dataLogin.validUsername);
   forgotPage.interceptForgot();
   forgotPage.clickReset();
   forgotPage.verifyintercept();
   forgotPage.verifyResetSuccess();
  });

  it("TC-002 User try to reset password with invalid username", () => {
   forgotPage.typeUsername('salah');
   forgotPage.clickReset();
     cy.contains("Reset Password link sent successfully").should("not.exist");
  });

  it("TC-003 - User try to reset password with empty username", () => {
    forgotPage.clickReset();
    forgotPage.verifyRequiredField();
  });

});