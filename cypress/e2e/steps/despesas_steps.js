import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// Simula login
Cypress.Commands.add("login", () => {
  window.localStorage.setItem("auth_token", "mock_token_123");
});

Given("que o servidor de aplicação está rodando", () => {
  cy.log("Aplicação iniciada");
});

Given("que eu estou logado e na página de {string}", () => {
  cy.login();
  cy.visit("/nova-despesa");
});

When("eu preencho o campo {string} com {string}", (campo, valor) => {
  const selector = {
    Valor: '[data-testid="input-valor"]',
    Data: '[data-testid="input-data"]',
    Descrição: '[data-testid="input-descricao"]',
  }[campo];

  cy.get(selector).clear().type(valor);
});

When("eu seleciono a {string} como {string}", (_, valor) => {
  cy.get('[data-testid="select-categoria"]').select(valor);
});

When("eu clico no botão {string}", () => {
  cy.get('[data-testid="btn-salvar-despesa"]').click();
});

Then("eu devo ser redirecionado para a página {string}", () => {
  cy.url().should("include", "/minhas-despesas");
});

Then("a mensagem de sucesso {string} deve ser exibida", (msg) => {
  cy.get('[data-testid="alerta-sucesso"]')
    .should("be.visible")
    .and("contain", msg);
});
