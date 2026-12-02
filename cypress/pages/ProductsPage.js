class ProductsPage {
  elements = {
    addToCartBtns: () => cy.get('.productinfo .add-to-cart'),
    cartModal: () => cy.get('.modal-content'),
    viewCartLink: () => cy.get('.modal-body a'),
  }

  visit() {
    cy.visit('/products')
  }

  addFirstProductToCart() {
    this.elements.addToCartBtns().first().click()
  }

  viewCart() {
    this.elements.cartModal().should('be.visible')
    this.elements.viewCartLink().click()
  }
}

export default new ProductsPage()