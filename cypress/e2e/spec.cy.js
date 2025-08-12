describe('template spec', () => {
  it('passes', () => {
    cy.viewport('iphone-x')
    cy.visit('https://ess.bfi.co.id/submittime/')
    cy.get('#userid').type('095050')
    cy.get('#password').type('bfi271119975050')
    cy.get(':nth-child(6) > .w-full').click()
  })
  
})