#language: pt

Funcionalidade: Cadastro de pessoa usuária
  Contexto:
    Dado que estou na página de cadastro de pessoa usuária

  Cenário: Validar cadastro bem-sucedido com todos os dados obrigatórios preenchidos
    Quando preencho todos os campos obrigatórios com dados válidos
    E aceito os termos obrigatórios
    E envio o formulário de cadastro
    Então devo ser redirecionada para a página de confirmação de cadastro

  Cenário: Validar que o sistema impede o cadastro com e-mail já utilizado
    E que existe uma conta cadastrada com o e-mail predefinido
    Quando preencho todos os campos obrigatórios com dados válidos
    E preencho os campos 'E-mail' e 'Confirme seu e-mail' com o e-mail predefinido
    E aceito os termos obrigatórios
    E envio o formulário de cadastro
    Então devo permanecer na página de cadastro
    E devo ver uma mensagem informando que o e-mail já está em uso

  Cenário: Validar que o sistema impede o cadastro com senha fora dos padrões exigidos
    Quando preencho todos os campos obrigatórios com dados válidos
    E preencho os campos senha e confirme sua senha com "Senha1234"
    E aceito os termos obrigatórios
    Então o sistema deve sinalizar que há critérios obrigatórios da senha não atendidos
    E o botão de envio do formulário deve estar desabilitado

  Cenário: Validar que o sistema impede o cadastro com e-mails não coincidentes
    Quando preencho todos os campos obrigatórios com dados válidos
    E preencho o campo confirme seu e-mail com um valor diferente
    E aceito os termos obrigatórios
    Então devo ver uma mensagem informando que os e-mails não coincidem
    E o botão de envio do formulário deve estar desabilitado

  Cenário: Validar que o sistema impede o cadastro com senhas não coincidentes
    Quando preencho todos os campos obrigatórios com dados válidos
    E preencho o campo confirme sua senha com um valor diferente
    E aceito os termos obrigatórios
    Então devo ver uma mensagem informando que as senhas não coincidem
    E o botão de envio do formulário deve estar desabilitado
