// Tests automatisés - US : Création de compte client
// Site testé : https://automationexercise.com

import signupLoginPage from '../pages/SignupLoginPage';
import accountInfoPage from '../pages/AccountInfoPage';
import accountCreatedPage from '../pages/AccountCreatedPage';
import homePage from '../pages/HomePage';


function creerCompte(user, email) {
  signupLoginPage.fillSignup(user.name, email);
  signupLoginPage.submitSignup();
  accountInfoPage.fillForm(user);
  accountInfoPage.submit();
  accountCreatedPage.continue();
}

describe('Création de compte client', () => {
  let user;
  let email;

  before(() => {
  
    cy.fixture('user').then((data) => {
      user = data;
    });
  });

  beforeEach(() => {
  
    email = 'qa_' + Date.now() + '@test.com';
    signupLoginPage.visit();
  });

  

  it(' Création de compte avec données valides', { tags: ['@smoke', '@regression'] }, () => {
    signupLoginPage.fillSignup(user.name, email);
    signupLoginPage.submitSignup();

    accountInfoPage.fillForm(user);
    accountInfoPage.submit();

  
    cy.url().should('include', '/account_created');
    accountCreatedPage.title().should('be.visible');

    accountCreatedPage.continue();
    homePage.loggedInAs().should('contain', user.name);

    homePage.deleteAccount();
  });

  it('Suppression du compte', { tags: '@regression' }, () => {
    creerCompte(user, email);

  
    homePage.deleteAccount();
    cy.get('[data-qa="continue-button"]').click();

    
    homePage.loggedInAs().should('not.exist');
  });

  it('Inscription avec un email déjà utilisé', { tags: '@regression' }, () => {
    
    creerCompte(user, email);
    homePage.logout();

    signupLoginPage.visit();
    signupLoginPage.fillSignup(user.name, email);
    signupLoginPage.submitSignup();

    signupLoginPage.errorMessage().should('be.visible');
    cy.url().should('include', '/signup');
  });

  it(' Création de compte sans mot de passe', { tags: '@regression' }, () => {
    signupLoginPage.fillSignup(user.name, email);
    signupLoginPage.submitSignup();
    
    accountInfoPage.fillForm(user, { skipPassword: true });
    accountInfoPage.submit();

    accountInfoPage.passwordField().invoke('prop', 'validationMessage').should('not.be.empty');
    cy.url().should('not.include', '/account_created');
  });

  it(' Inscription avec un email au format invalide', { tags: '@regression' }, () => {
    signupLoginPage.fillSignup(user.name, 'test@');
    signupLoginPage.submitSignup();

    signupLoginPage.signupEmailField().invoke('prop', 'validationMessage').should('not.be.empty');
    cy.url().should('include', '/login');
  });

});