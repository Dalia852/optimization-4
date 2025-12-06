/* eslint-disable no-undef */
describe("Form Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
    cy.wait(1000);
    cy.get("#cardSetPage").click({ force: true });
    cy.wait(1000);
  });

  describe("Create Set Form - Happy Path", () => {
    it("should successfully create a new card set with valid input", () => {
      cy.get('[data-cy="toggle_form"]').click({ force: true });
      cy.wait(500);
      cy.get('input[name="titleInput"]').type("Test Set");
      cy.get('[data-cy="set_form"] input[type="submit"]').click();
      cy.wait(500);
      cy.contains("Test Set").should("be.visible");
    });
  });

  describe("Create Set Form - Unhappy Path", () => {
    it("should show error when submitting empty title", () => {
      cy.get('[data-cy="toggle_form"]').click({ force: true });
      cy.wait(500);
      cy.get('[data-cy="set_form"] input[type="submit"]').click();
      cy.wait(500);
      cy.contains(/TITLE CANNOT BE EMPTY/i).should("be.visible");
    });
  });

  describe("Add Card Form - Happy Path", () => {
    it("should successfully add a new card with valid input", () => {
      cy.get('[data-cy="toggle_form"]').click({ force: true });
      cy.wait(500);
      cy.get('input[name="titleInput"]').type("Card Test Set");
      cy.get('[data-cy="set_form"] input[type="submit"]').click();
      cy.wait(1000);
      cy.contains("Card Test Set").click({ force: true });
      cy.wait(2000);
      cy.get('input[name="termInput"]').type("What is 2+2?", { force: true });
      cy.get('input[name="descriptionInput"]').type("4", { force: true });
      cy.get('[data-cy="card_form"] input[type="submit"]').click({
        force: true,
      });
      cy.wait(500);
      cy.contains("What is 2+2?").should("be.visible");
    });
  });

  describe("Add Card Form - Unhappy Path", () => {
    beforeEach(() => {
      cy.get('[data-cy="toggle_form"]').click({ force: true });
      cy.wait(500);
      cy.get('input[name="titleInput"]').type("Error Test Set");
      cy.get('[data-cy="set_form"] input[type="submit"]').click();
      cy.wait(1000);
      cy.contains("Error Test Set").click({ force: true });
      cy.wait(2000);
    });

    it("should show error when submitting empty term", () => {
      cy.get('input[name="descriptionInput"]').type("Answer without question", {
        force: true,
      });
      cy.get('[data-cy="card_form"] input[type="submit"]').click({
        force: true,
      });
      cy.wait(500);
      cy.contains(/TERM CANNOT BE EMPTY/i).should("be.visible");
    });

    it("should show error when submitting empty description", () => {
      cy.get('input[name="termInput"]').type("Question without answer", {
        force: true,
      });
      cy.get('[data-cy="card_form"] input[type="submit"]').click({
        force: true,
      });
      cy.wait(500);
      cy.contains(/DESCRIPTION CANNOT BE EMPTY/i).should("be.visible");
    });

    it("should show error when submitting both empty", () => {
      cy.get('[data-cy="card_form"] input[type="submit"]').click({
        force: true,
      });
      cy.wait(500);
      cy.contains(/TERM AND DESCRIPTION CANNOT BE EMPTY/i).should("be.visible");
    });
  });
});
