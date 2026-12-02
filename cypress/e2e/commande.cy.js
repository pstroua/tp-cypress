import signupLoginPage from '../pages/SignupLoginPage';
import accountInfoPage from '../pages/AccountInfoPage';
import accountCreatedPage from '../pages/AccountCreatedPage';
import homePage from '../pages/HomePage';
import productsPage from '../pages/ProductsPage';
import cartPage from '../pages/CartPage';
import checkoutPage from '../pages/CheckoutPage';
import paymentPage from '../pages/PaymentPage';

function creerCompte(user, email) {
  signupLoginPage.visit();
  signupLoginPage.fillSignup(user.name, email);
  signupLoginPage.submitSignup();
  accountInfoPage.fillForm(user);
  accountInfoPage.submit();
  accountCreatedPage.continue();
}

describe('Produits, panier et paiement', () => {
  let user;
  let carte;
  let email;

  before(() => {
    cy.fixture('user').then((data) => {
      user = data;
    });
    
    cy.fixture('payment').then((data) => {
      carte = data;
    });
  });

  beforeEach(() => {
    email = 'qa_' + Date.now() + '@test.com';
  });

  it('Passer commande sans être connecté', { tags: '@regression' }, () => {
    productsPage.visit();
    productsPage.addFirstProductToCart();
    productsPage.viewCart();

    cartPage.proceedToCheckout();

    // le site demande de se connecter avant de commander
    cartPage.loginModal().should('be.visible').and('contain', 'Register / Login');
  });

  it('Commande complète jusqu\'au paiement', { tags: ['@smoke', '@regression'] }, () => {
    // Se connecter
    creerCompte(user, email);

    // ajout du produit au panier
    productsPage.visit();
    productsPage.addFirstProductToCart();
    productsPage.viewCart();
    cartPage.proceedToCheckout();

    // page checkout : l'adresse meme que celle du compte
    checkoutPage.deliveryAddress().should('contain', user.address).and('contain', user.city);
    checkoutPage.addComment('Commande de test Cypress');
    checkoutPage.placeOrder();

    // paiement
    paymentPage.fillCard(carte);
    paymentPage.pay();

    // vérifications
    paymentPage.orderPlaced().should('be.visible');
    cy.contains('Congratulations! Your order has been confirmed!').should('be.visible');

    // delete compte
    cy.get('[data-qa="continue-button"]').click();
    homePage.deleteAccount();
  });
});