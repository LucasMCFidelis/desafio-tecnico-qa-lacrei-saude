#language: pt

Funcionalidade: Busca de profissionais
  Contexto: 
    Dado que estou na página de busca de pessoa profissional

  Cenário: Validar busca de profissional sem preencher o campo de pesquisa
    Quando envio a busca
    Então devo ver a lista de pessoas profissionais disponíveis
  
  Cenário: Validar busca de profissional por termo com acentuação
    Quando preencho o campo de busca com "Indígena"
    E envio a busca
    Então devo ver a lista de pessoas profissionais disponíveis