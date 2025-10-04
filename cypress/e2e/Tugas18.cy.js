describe('API Testing', () =>{

    it('List Users', () =>{
        cy.request('GET', 'https://reqres.in/api/users?page=2').then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('data')
            expect(response.body.data).to.be.an('array')
        })
    })

    it('Single User', () =>{
        cy.request('GET', 'https://reqres.in/api/users/2').then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('data')
            expect(response.body).to.have.property('support')
        })
    })

    it('List Resources', () =>{
        cy.request('GET', 'https://reqres.in/api/unknown').then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('data')
            expect(response.body.data).to.be.an('array')
        })
    })

    it('Single Resource', () =>{
        cy.request('GET', 'https://reqres.in/api/unknown/2').then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('data')
            expect(response.body).to.have.property('support')
        })
    })

   it('Create', () => {
        cy.request({
            method: 'Post',
            url: 'https://reqres.in/api/users',
            body: {
                name: 'Raisha',
                job: 'tester'
            },
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        })
            .then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('id')
            expect(response.body).to.have.property('name', 'Raisha')
            expect(response.body).to.have.property('job', 'tester') 
        }) 
   })

   it('Update', () => {
        cy.request({
            method: 'Put',
            url: 'https://reqres.in/api/users/2',
            body: {
                name: 'Raisha',
                job: 'QA'
            },
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        })
            .then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('name', 'Raisha')
            expect(response.body).to.have.property('job', 'QA') 
        }) 
   })

   it('Update', () => {
        cy.request({
            method: 'Patch',
            url: 'https://reqres.in/api/users/2',
            body: {
                name: 'Raisha',
                job: 'QA'
            },
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        })
            .then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('name', 'Raisha')
            expect(response.body).to.have.property('job', 'QA') 
        }) 
   })

   it('Register Successful', () => {
        cy.request({
            method: 'Post',
            url: 'https://reqres.in/api/register',
            body: {
                email: 'eve.holt@reqres.in',
                password: 'pistol'
            },
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        })
            .then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('id')
            expect(response.body).to.have.property('token') 
        }) 
   })

   it('Login Successful', () => {
        cy.request({
            method: 'Post',
            url: 'https://reqres.in/api/login',
            body: {
                email: 'eve.holt@reqres.in',
                password: 'cityslicka'
            },
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        })
            .then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('token') 
        }) 
   })

})