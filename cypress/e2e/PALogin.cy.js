import dataLogin from '../fixtures/dataLogin.json'
import loginPage from '../support/pageObjects/loginPage.js'

describe("Login OrangeHRM with POM", () => {
  const pageLogin = loginPage;

  beforeEach(() => {
    loginPage.visit();
  });

  it("TC-001 - User try to log in using valid username and valid password", () => {
    loginPage.typeUsername(dataLogin.validUsername);
    loginPage.typePassword(dataLogin.validPassword);
    loginPage.interceptLogin();
    loginPage.clickLogin();
    loginPage.verifyIntercept();
    loginPage.verifyLoginSuccess();
  });

  it("TC-002 - User try to log in using valid username and invalid password", () => {
    loginPage.typeUsername(dataLogin.validUsername);
    loginPage.typePassword(dataLogin.invalidPassword);
    loginPage.clickLogin();
    loginPage.verifyLoginFailed();
  });

  it("TC-003 - User try to log in using invalid username and valid password", () => {
    loginPage.typeUsername(dataLogin.invalidUsername);
    loginPage.typePassword(dataLogin.validPassword);
    loginPage.clickLogin();
    loginPage.verifyLoginFailed();
  });

  it("TC-004 - User try lo log in using valid username and empty password", () => {
    loginPage.typePassword(dataLogin.validUsername);
    loginPage.clickLogin();
    loginPage.verifyUsernameFailed();
  });

  it("TC-005 - User try to log in using empty username and valid password", () => {
    loginPage.typeUsername(dataLogin.validPassword);
    loginPage.clickLogin();
    loginPage.verifyPasswordFailed();
  });

  it("TC-006 - User try to log in using empty username and empty password", () => {
    loginPage.clickLogin();
    loginPage.verifyRequiredField();
  });

});