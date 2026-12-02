class SignupLoginPage {
  elements = {
   
    signupName: () => cy.get('[data-qa="signup-name"]'),
    signupEmail: () => cy.get('[data-qa="signup-email"]'),
    signupBtn: () => cy.get('[data-qa="signup-button"]'),
    errorMsg: () => cy.contains('p', 'Email Address already exist!'),

    loginEmail: () => cy.get('[data-qa="login-email"]'),
    loginPassword: () => cy.get('[data-qa="login-password"]'),
    loginBtn: () => cy.get('[data-qa="login-button"]'),
  }

  visit() {
    cy.visit('/login')
  }

  setSignupName(name) {
    // on attend que le champ soit actif (la page peut charger lentement)
    this.elements.signupName().should('be.enabled').type(name)
  }
  setSignupEmail(email) {
    this.elements.signupEmail().should('be.enabled').type(email)
  }
  submitSignup() {
    this.elements.signupBtn().click()
  }

  fillSignup(name, email) {
    this.setSignupName(name)
    this.setSignupEmail(email)
  }

  fillSignupEmailOnly(email) {
    this.setSignupEmail(email)
  }

  errorMessage() {
    return this.elements.errorMsg()
  }
  signupNameField() {
    return this.elements.signupName()
  }
  signupEmailField() {
    return this.elements.signupEmail()
  }

  setLoginEmail(email) {
    this.elements.loginEmail().should('be.enabled').type(email)
  }
  setLoginPassword(password) {
    this.elements.loginPassword().type(password, { log: false })
  }
  submitLogin() {
    this.elements.loginBtn().click()
  }

  login(email, password) {
    this.setLoginEmail(email)
    this.setLoginPassword(password)
    this.submitLogin()
  }
}

export default new SignupLoginPage()