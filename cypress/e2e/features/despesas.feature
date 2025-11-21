# language: pt

Funcionalidade: Gerenciar despesas

  Cenário: Registrar uma nova despesa com sucesso
    Dado que o servidor de aplicação está rodando
    E que eu estou logado e na página de "Nova Despesa"
    Quando eu preencho o campo "Valor" com "150"
    E eu preencho o campo "Data" com "2025-01-15"
    E eu preencho o campo "Descrição" com "Compra de ração"
    E eu seleciono a "Categoria" como "Alimentação"
    E eu clico no botão "Salvar"
    Então eu devo ser redirecionado para a página "Minhas Despesas"
    E a mensagem de sucesso "Despesa registrada com sucesso!" deve ser exibida
