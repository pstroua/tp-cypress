class CheckoutPage {
  elements = {
    addresses: () => cy.get('.address'),
    comment: () => cy.get('.form-control[name="message"]'),
    placeOrderBtn: () => cy.get('.check_out'),
  }

  // premier bloc d'adresse = adresse de livraison
  deliveryAddress() {
    return this.elements.addresses().first()
  }

  addComment(texte) {
    this.elements.comment().type(texte)
  }

  placeOrder() {
    this.elements.placeOrderBtn().click()
  }
}

export default new CheckoutPage()