class AccountCreatedPage {
  elements = {
    title: () => cy.get('[data-qa="account-created"]'),
    continueBtn: () => cy.get('[data-qa="continue-button"]'),
  }

  title() {
    return this.elements.title()
  }

  continue() {
    this.elements.continueBtn().click()
  }
}

export default new AccountCreatedPage()