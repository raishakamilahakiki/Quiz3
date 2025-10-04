import loginPom from "../support/pageObjects/loginPom"; 
import dataPom from "../fixtures/dataPom.json"

describe('Login OrangeHRM Test Case', () => {

  // 1. User try to log in using valid username and valid password
  it('User try to log in using valid username and valid password', () => {
    loginPom.visit()
    loginPom.inputUsername(dataPom.validUsername)
    loginPom.inputPassword(dataPom.validPassword)
    loginPom.clickLogin()
    loginPom.assertionLogin()
  })

  // 2. User try to log in using valid username and invalid password
  it('User try to log in using valid username and invalid password', () => {
    loginPom.visit()
    loginPom.inputUsername(dataPom.validUsername)
    loginPom.inputPassword(dataPom.invalidPassword)
    loginPom.clickLogin()
    loginPom.assertionLogin()
  })

  // 3. User try to log in using invalid username and valid password
  it('User try to log in using invalid username and valid password', () => {
    loginPom.visit()
    loginPom.inputUsername(dataPom.invalidUsername)
    loginPom.inputPassword(dataPom.validPassword)
    loginPom.clickLogin()
    loginPom.assertionLogin()
  })

  // 4. User try lo log in using valid username and empty password
  it('User try lo log in using valid username and empty password', () => {
    loginPom.visit()
    loginPom.inputUsername(dataPom.validUsername)
    loginPom.clickLogin()
    loginPom.assertionLogin()
  })

  // 5. User try to log in using empty username and valid password
  it('User try to log in using empty username and valid password', () => {
    loginPom.visit()
    loginPom.inputPassword(dataPom.validPassword)
    loginPom.clickLogin()
    loginPom.assertionLogin()
  })

  // 6. User try to log in using empty username and empty password
  it('User try to log in using empty username and empty password', () => {
    loginPom.visit()
    loginPom.clickLogin()
    loginPom.assertionLogin()
  })

})