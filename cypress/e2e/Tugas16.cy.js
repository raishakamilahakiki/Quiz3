describe('Login OrangeHRM Test Case', () => {

  // 1. User try to log in using valid username and valid password
  it('User try to log in using valid username and valid password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')

    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    
    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/action-summary').as('actionsummary')
    
    cy.get('button[type="submit"]').click()

    cy.wait('@actionsummary').its('Response.statuscode').should('eq',304)
  })

  // 2. User try to log in using valid username and invalid password
  it('User try to log in using valid username and invalid password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')

    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('Raisha')

    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/images/ohrm_branding.png?v=1721393199309').as('Branding')

    cy.get('button[type="submit"]').click()

    cy.wait('@Branding').its('response.statuscode').should('eq',304)
  })

  // 3. User try to log in using invalid username and valid password
  it('User try to log in using invalid username and valid password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')

    cy.get('input[name="username"]').type('Raisha')
    cy.get('input[name="password"]').type('admin123')
    
    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/images/ohrm_logo.png').as('Logo')

    cy.get('button[type="submit"]').click()

    cy.wait('@Logo').its('response.statuscode').should('eq',304)
  })

  // 4. User try lo log in using valid username and empty password
  it('User try lo log in using valid username and empty password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')

    cy.get('input[name="username"]').type('Admin')

    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/dist/img/blob.svg').as('Blob')

    cy.get('button[type="submit"]').click()

    cy.wait('@Blob').its('response.statuscode').should('eq',304)
  })

  // 5. User try to log in using empty username and valid password
  it('User try to log in using empty username and valid password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')

    cy.get('input[name="password"]').type('admin123')

    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('Messages')

    cy.get('button[type="submit"]').click()

    cy.wait('@Messages').its('response.statuscode').should('eq',304)
  })

  // 6. User try to log in using empty username and empty password
  it('User try to log in using empty username and empty password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')

    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/images/ohrm_logo.png').as('Logo')

    cy.get('button[type="submit"]').click()

    cy.wait('@Logo').its('response.statuscode').should('eq',304)
  })

  // 7. User forgot the password and clicks "Forgot your password?" button
  it('User forgot the password and clicks "Forgot your password?" button', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')

    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('Messages')

    cy.contains('Forgot your password?').click()

    cy.wait('@Messages').its('response.statuscode').should('eq',304)
  })

})