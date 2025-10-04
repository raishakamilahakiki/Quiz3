class loginPom {
    visit (){
        cy.visit('https://opensource-demo.orangehrmlive.com/')
    }
    inputUsername (username){
        cy.get('input[name="username"]').type(username)
    }
    inputPassword (password){
        cy.get('input[name="password"]').type(password)
    }
    clickLogin(){
        cy.get('button[type="submit"]').click()
    }
    assertionLogin (){
        cy.url().should('include', '/dashboard')
    }
}
export default new loginPom()