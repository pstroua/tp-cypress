class HomePage {
  loggedInAs() {
    return cy.contains('Logged in as');
  }

  logout() {
    cy.get('a[href="/logout"]').click();
  }

  deleteAccount() {
    cy.get('a[href="/delete_account"]').click();
    cy.get('[data-qa="account-deleted"]').should('be.visible');
  }
}

export default new HomePage();