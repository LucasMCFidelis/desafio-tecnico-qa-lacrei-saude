#language: pt

Funcionalidade: Cadastro de pessoa usuária

  Cenário: Validar cadastro bem-sucedido com todos os dados obrigatórios preenchidos
    Dado que estou na página de cadastro de pessoa usuária
    Quando preencho todos os campos obrigatórios com dados válidos
    E aceito os termos obrigatórios
    E envio o formulário de cadastro
    Então devo ser redirecionada para a página de confirmação de cadastro
