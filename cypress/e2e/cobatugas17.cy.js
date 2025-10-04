import loginPom from "../support/pageObjects/loginPom"; 
import dataPom from "../fixtures/dataPom.json"

describe('Login OrangeHRM Test Case', () => {

  // 1. User try to log in using valid username and valid password
  it('User try to log in using valid username and valid password', () => {
    // cy.visit('https://opensource-demo.orangehrmlive.com/')
    loginPom.visit

    // cy.get('input[name="username"]').type('Admin')
    loginPom.inputUsername

    // cy.get('input[name="password"]').type('admin123')
    loginPom.inputPassword

    // cy.get('button[type="submit"]').click()
    loginPom.clickLogin

    // cy.url().should('include', '/dashboard')
    loginPom.assertionLogin
  })

  // 2. User try to log in using valid username and invalid password
  it('User try to log in using valid username and invalid password', () => {
    // cy.visit('https://opensource-demo.orangehrmlive.com/')
    loginPom.visit()

    // cy.get('input[name="username"]').type('Admin')
    loginPom.inputUsername()

    // cy.get('input[name="password"]').type('Raisha')
    loginPom.inputPassword
    
    // cy.get('button[type="submit"]').click()
    loginPom.clickLogin

    //cy.get('.oxd-alert-content').should('contain', 'Invalid credentials')
    loginPom.assertionLogin
  })

  // 3. User try to log in using invalid username and valid password
  it('User try to log in using invalid username and valid password', () => {
    // cy.visit('https://opensource-demo.orangehrmlive.com/')
    loginPom.visit
    
    // cy.get('input[name="username"]').type('Raisha')
    loginPom.inputUsername
    
    // cy.get('input[name="password"]').type('admin123')
    loginPom.inputPassword
    
    // cy.get('button[type="submit"]').click()
    loginPom.clickLogin
    
    // cy.get('.oxd-alert-content').should('contain', 'Invalid credentials')
    loginPom.assertionLogin
  })

  // 4. User try lo log in using valid username and empty password
  it('User try lo log in using valid username and empty password', () => {
    // cy.visit('https://opensource-demo.orangehrmlive.com/')
    loginPom.visit
    
    // cy.get('input[name="username"]').type('Admin')
    loginPom.inputUsername
    
    // cy.get('button[type="submit"]').click()
    loginPom.clickLogin
    
    // cy.get('.oxd-input-group .oxd-text').should('contain', 'Required')
    loginPom.assertionLogin
  })

  // 5. User try to log in using empty username and valid password
  it('User try to log in using empty username and valid password', () => {
    // cy.visit('https://opensource-demo.orangehrmlive.com/')
    loginPom.visit
    
    // cy.get('input[name="password"]').type('admin123')
    loginPom.inputPassword
    
    // cy.get('button[type="submit"]').click()
    loginPom.clickLogin
    
    // cy.get('.oxd-input-group .oxd-text').should('contain', 'Required')
    loginPom.assertionLogin
  })

  // 6. User try to log in using empty username and empty password
  it('User try to log in using empty username and empty password', () => {
    // cy.visit('https://opensource-demo.orangehrmlive.com/')
    loginPom.visit
    
    // cy.get('button[type="submit"]').click()
    loginPom.clickLogin
    
    // cy.get('.oxd-input-group .oxd-text').should('contain', 'Required')
    loginPom.assertionLogin
  })

})