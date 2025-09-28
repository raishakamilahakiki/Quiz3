describe('Login OrangeHRM Test Case', () => {

  // 1. User try to log in using valid username and valid password
  it('User try to log in using valid username and valid password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()

    // Assertion
    cy.url().should('include', '/dashboard')
    cy.get('h6').should('contain', 'Dashboard')
  })

  // 2. User try to log in using valid username and invalid password
  it('User try to log in using valid username and invalid password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('Raisha')
    cy.get('button[type="submit"]').click()

    // Assertion
    cy.get('.oxd-alert-content').should('contain', 'Invalid credentials')
  })

  // 3. User try to log in using invalid username and valid password
  it('User try to log in using invalid username and valid password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.get('input[name="username"]').type('Raisha')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()

    // Assertion
   cy.get('.oxd-alert-content').should('contain', 'Invalid credentials')
  })

  // 4. User try lo log in using valid username and empty password
  it('User try lo log in using valid username and empty password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.get('input[name="username"]').type('Admin')
    cy.get('button[type="submit"]').click()

    // Assertion
    cy.get('.oxd-input-group .oxd-text').should('contain', 'Required')
  })

  // 5. User try to log in using empty username and valid password
  it('User try to log in using empty username and valid password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()

    // Assertion
    cy.get('.oxd-input-group .oxd-text').should('contain', 'Required')
  })

  // 6. User try to log in using empty username and empty password
  it('User try to log in using empty username and empty password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.get('button[type="submit"]').click()

    // Assertion
    cy.get('.oxd-input-group .oxd-text').should('contain', 'Required')
  })

  // 7. User forgot the password and clicks "Forgot your password?" button
  it('User forgot the password and clicks "Forgot your password?" button', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.contains('Forgot your password?').click()

    // Assertion
    cy.url().should('include', '/auth/requestPasswordResetCode')
    cy.get('h6').should('contain', 'Reset Password')
  })

})
