/* eslint-disable no-undef */
describe("Navigation Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
    cy.wait(1000);
  });

  describe("Happy Path Navigation", () => {
    it("should navigate to Card Set page when clicking Card Set in menu", () => {
      cy.get("#cardSetPage").click({ force: true });
      cy.wait(500);
      cy.contains("Card Sets").should("be.visible");
    });

    it("should navigate to About page when clicking About in menu", () => {
      cy.get("#aboutPage").click({ force: true });
      cy.wait(500);
      cy.contains("About").should("be.visible");
    });

    it("should navigate to Home page when clicking Home in menu", () => {
      cy.get("#aboutPage").click({ force: true });
      cy.wait(500);
      cy.get("#homePage").click({ force: true });
      cy.wait(500);
      cy.contains("Study Night").should("be.visible");
    });

    it("should persist state when navigating between pages", () => {
      // Create a set on card sets page
      cy.get("#cardSetPage").click({ force: true });
      cy.wait(1000);
      cy.get('[data-cy="toggle_form"]').click({ force: true });
      cy.wait(500);
      cy.get('input[name="titleInput"]').type("Persistent Set");
      cy.get('[data-cy="set_form"] input[type="submit"]').click();
      cy.wait(500);

      // Navigate away and back
      cy.get("#aboutPage").click({ force: true });
      cy.wait(500);
      cy.get("#cardSetPage").click({ force: true });
      cy.wait(1000);

      // Verify set still exists
      cy.contains("Persistent Set").should("be.visible");
    });
  });

  describe("Navigation - Boundary Cases", () => {
    it("should handle rapid navigation clicks", () => {
      cy.get("#cardSetPage").click({ force: true });
      cy.get("#aboutPage").click({ force: true });
      cy.get("#homePage").click({ force: true });
      cy.wait(1000);

      // Should end up on home page
      cy.contains("Study Night").should("be.visible");
    });

    it("should handle navigation from loading state", () => {
      cy.get("#cardSetPage").click({ force: true });
      // Click away before load completes
      cy.get("#aboutPage").click({ force: true });
      cy.wait(500);

      cy.contains("About").should("be.visible");
    });
  });
});
