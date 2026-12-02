class CartPage {
  elements = {
    checkoutBtn: () => cy.get('.check_out'),
    loginModal: () => cy.get('.modal-content'),
  }

  proceedToCheckout() {
    this.elements.checkoutBtn().click()
  }

  // popup affichée si on n'est pas connecté
  loginModal() {
    return this.elements.loginModal()
  }
}

export default new CartPage()