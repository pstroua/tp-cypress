class PaymentPage {
  elements = {
    nameOnCard: () => cy.get('[data-qa="name-on-card"]'),
    cardNumber: () => cy.get('[data-qa="card-number"]'),
    cvc: () => cy.get('[data-qa="cvc"]'),
    expiryMonth: () => cy.get('[data-qa="expiry-month"]'),
    expiryYear: () => cy.get('[data-qa="expiry-year"]'),
    payBtn: () => cy.get('[data-qa="pay-button"]'),
    orderPlaced: () => cy.get('[data-qa="order-placed"]'),
  }

  setNameOnCard(n) {
    this.elements.nameOnCard().type(n)
  }
  setCardNumber(num) {
    this.elements.cardNumber().type(num)
  }
  setCvc(c) {
    this.elements.cvc().type(c)
  }
  setExpiry(month, year) {
    this.elements.expiryMonth().type(month)
    this.elements.expiryYear().type(year)
  }

  fillCard(carte) {
    this.setNameOnCard(carte.name)
    this.setCardNumber(carte.number)
    this.setCvc(carte.cvc)
    this.setExpiry(carte.month, carte.year)
  }

  pay() {
    this.elements.payBtn().click()
  }

  orderPlaced() {
    return this.elements.orderPlaced()
  }
}

export default new PaymentPage()