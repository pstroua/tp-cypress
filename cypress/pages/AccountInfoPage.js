class AccountInfoPage {
  elements = {
    titleMr: () => cy.get('#id_gender1'),
    password: () => cy.get('[data-qa="password"]'),
    days: () => cy.get('[data-qa="days"]'),
    months: () => cy.get('[data-qa="months"]'),
    years: () => cy.get('[data-qa="years"]'),
    firstName: () => cy.get('[data-qa="first_name"]'),
    lastName: () => cy.get('[data-qa="last_name"]'),
    company: () => cy.get('[data-qa="company"]'),
    address: () => cy.get('[data-qa="address"]'),
    address2: () => cy.get('[data-qa="address2"]'),
    country: () => cy.get('[data-qa="country"]'),
    state: () => cy.get('[data-qa="state"]'),
    city: () => cy.get('[data-qa="city"]'),
    zipcode: () => cy.get('[data-qa="zipcode"]'),
    mobile: () => cy.get('[data-qa="mobile_number"]'),
    createAccountBtn: () => cy.get('[data-qa="create-account"]'),
  }

  setTitle() {
    this.elements.titleMr().check()
  }
  setPassword(p) {
    this.elements.password().type(p, { log: false })
  }
  setBirthDate(day, month, year) {
    this.elements.days().select(day)
    this.elements.months().select(month)
    this.elements.years().select(year)
  }
  setFirstName(f) {
    this.elements.firstName().type(f)
  }
  setLastName(l) {
    this.elements.lastName().type(l)
  }
  setCompany(c) {
    this.elements.company().type(c)
  }
  setAddress(a1, a2) {
    this.elements.address().type(a1)
    this.elements.address2().type(a2)
  }
  setCountry(c) {
    this.elements.country().select(c)
  }
  setState(s) {
    this.elements.state().type(s)
  }
  setCity(c) {
    this.elements.city().type(c)
  }
  setZipcode(z) {
    this.elements.zipcode().type(z)
  }
  setMobile(m) {
    this.elements.mobile().type(m)
  }

  // remplit tout le formulaire (skipPassword: true pour laisser le mot de passe vide)
  fillForm(user, { skipPassword = false } = {}) {
    this.setTitle()
    if (!skipPassword) {
      this.setPassword(user.password)
    }
    this.setBirthDate(user.day, user.month, user.year)
    this.setFirstName(user.firstName)
    this.setLastName(user.lastName)
    this.setCompany(user.company)
    this.setAddress(user.address, user.address2)
    this.setCountry(user.country)
    this.setState(user.state)
    this.setCity(user.city)
    this.setZipcode(user.zipcode)
    this.setMobile(user.mobile)
  }

  submit() {
    this.elements.createAccountBtn().click()
  }

  passwordField() {
    return this.elements.password()
  }
}

export default new AccountInfoPage()