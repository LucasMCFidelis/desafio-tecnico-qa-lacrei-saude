# QA | Desafio Técnico Lacrei Saúde

Repositório de automação de testes E2E da plataforma de pacientes da **Lacrei Saúde**, desenvolvido como parte do desafio técnico de QA. O projeto utiliza Cypress, Cucumber e TypeScript para automatizar cenários do fluxo de cadastro e executá-los localmente ou pelo GitHub Actions.

A documentação dos testes manuais, evidências e demais validações está organizada no Notion, evitando duplicação entre as plataformas.

## Documentação do desafio

A documentação pública está organizada nas seguintes páginas:

| Conteúdo                         | Documentação                                                                                                              |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Casos de teste e plano de testes | [Testes – Notion](https://app.notion.com/p/4365bc2af18e80d681dce0d64ad60ca8?v=4375bc2af18e80f9bda5000cda981e07)           |
| Bugs e melhorias                 | [Bugs e Melhorias – Notion](https://app.notion.com/p/4375bc2af18e80fba73bd2971da171ab?v=4375bc2af18e80c4b34a000c6a61df45) |
| Evidências compartilhadas        | [Evidências – Notion](https://app.notion.com/p/4385bc2af18e8053ada0c8483980d31f?v=4385bc2af18e801ab18f000cdd68d14e)       |

A página de **Testes** reúne os cenários funcionais e suas visualizações de acessibilidade, desempenho e responsividade. As evidências são referenciadas pelos testes e pelos registros de bugs e melhorias. A página principal do Notion centraliza a navegação entre essas entregas.

## Escopo da automação

A automação implementada neste repositório cobre o formulário de cadastro de pessoa usuária e busca de profissionais, com cenários positivos e negativos:

- Cadastro com dados válidos e confirmação do redirecionamento para a verificação de e-mail.
- Tentativa de cadastro com e-mail já utilizado.
- Validação de critérios obrigatórios de senha.
- Validação de e-mails divergentes.
- Validação de senhas divergentes.
- Validação da busca de profissional sem preencher o campo de pesquisa.
- Validação da busca de profissional por termo com acentuação.

Os cenários estão descritos em Gherkin em `cypress/e2e/features/cadastro.feature`, com suas implementações em `cypress/e2e/steps/cadastro.ts`.

Também existem comandos personalizados para preenchimento do formulário e login. O comando de login utiliza `cy.session()` para permitir o reaproveitamento de sessão; ele está disponível no projeto, mas não é chamado pelos cenários de cadastro atualmente implementados.

Os testes manuais dos fluxos de cadastro, busca de pessoa profissional e recuperação de senha, incluindo Desktop e Mobile, estão documentados no Notion. A automação deste repositório não deve ser interpretada como cobertura automatizada de todos esses fluxos.

## Tecnologias e ferramentas

- [Cypress](https://www.cypress.io/) – automação E2E.
- [Cucumber](https://cucumber.io/) / Gherkin – especificação dos cenários.
- TypeScript – implementação dos passos e comandos.
- Mochawesome – geração do relatório HTML.
- GitHub Actions – execução automatizada em CI.

## Pré-requisitos

- Node.js 24 (versão utilizada no workflow de CI).
- npm.
- Git.
- Google Chrome para execução local no mesmo navegador configurado no CI.

## Configuração do ambiente

1. Clone o repositório e acesse a pasta do projeto:

   ```bash
   git clone https://github.com/LucasMCFidelis/desafio-tecnico-qa-lacrei-saude
   cd desafio-tecnico-qa-lacrei-saude
   ```

2. Instale as dependências:

   ```bash
   npm ci
   ```

3. Crie o arquivo local de variáveis a partir do modelo:

   **Windows PowerShell**

   ```powershell
   Copy-Item cypress.env.example.json cypress.env.json
   ```

   **Linux/macOS**

   ```bash
   cp cypress.env.example.json cypress.env.json
   ```

4. Preencha `cypress.env.json` com credenciais de uma conta de teste. Exemplo de estrutura:

   ```json
   {
     "USER_EMAIL": "email-da-conta-de-teste",
     "USER_PASSWORD": "senha-da-conta-de-teste",
     "CF_CLIENT_ID": "",
     "CF_CLIENT_SECRET": ""
   }
   ```

   `USER_EMAIL` deve corresponder a uma conta já cadastrada no Staging para que o cenário de e-mail já utilizado valide a resposta esperada da API. `USER_PASSWORD` é utilizado pelo comando de login. Os campos `CF_CLIENT_ID` e `CF_CLIENT_SECRET` são opcionais e só devem ser preenchidos se o ambiente exigir Cloudflare Access. Durante a janela do desafio (14 a 18/12/2026), o acesso ao Staging foi liberado sem essa configuração.

> Não utilize credenciais pessoais ou dados reais de pessoas usuárias. Utilize uma conta de teste e dados fictícios/descartáveis. O arquivo `cypress.env.json` é ignorado pelo Git e não deve ser versionado.

## Execução dos testes

### Execução interativa

Abre a interface do Cypress:

```bash
npx cypress open
```

Selecione **E2E Testing**, escolha o navegador e execute o arquivo `cadastro.feature`.

### Execução em linha de comando

Executa toda a suíte E2E:

```bash
npx cypress run --browser chrome
```

Executa somente a funcionalidade de cadastro:

```bash
npx cypress run --browser chrome --spec "cypress/e2e/features/cadastro.feature"
```

O relatório HTML do Mochawesome é configurado para `cypress/reports/`. As screenshots geradas em caso de falha ficam em `cypress/screenshots/`. Esses diretórios são ignorados pelo Git.

### Execução manual

Os testes manuais devem ser executados conforme os casos e procedimentos registrados no [Notion – Testes](https://app.notion.com/p/4365bc2af18e80d681dce0d64ad60ca8?v=4375bc2af18e80f9bda5000cda981e07). Registre os resultados e evidências na documentação compartilhada, contemplando:

- Desktop: viewport superior a 1024 px.
- Mobile: viewport entre 350 px e 450 px.
- Fluxos funcionais de cadastro, busca e contato com pessoa profissional e recuperação de senha.
- Acessibilidade, desempenho e responsividade.

Os achados devem ser relacionados à base consolidada de [Bugs e Melhorias](https://app.notion.com/p/4375bc2af18e80fba73bd2971da171ab?v=4375bc2af18e80c4b34a000c6a61df45), com suas respectivas [evidências](https://app.notion.com/p/4385bc2af18e8053ada0c8483980d31f?v=4385bc2af18e801ab18f000cdd68d14e).

## Integração contínua (GitHub Actions)

O workflow está em `.github/workflows/ci.yml` e executa os testes:

- Em push para as branches `main` e `develop`.
- Em pull requests.
- Sob demanda, por `workflow_dispatch`.

O pipeline utiliza Node.js 24, instala as dependências com `npm ci` e executa o Cypress no Chrome em modo headless.

### Secrets necessários

Configure em **GitHub → Settings → Secrets and variables → Actions → New repository secret**:

| Secret                  | Finalidade               |
| ----------------------- | ------------------------ |
| `CYPRESS_USER_EMAIL`    | E-mail da conta de teste |
| `CYPRESS_USER_PASSWORD` | Senha da conta de teste  |

O workflow injeta essas variáveis na execução do Cypress. Não inclua credenciais diretamente no código, nos arquivos `.feature`, nos commits ou nos logs.

Ao final da execução, o workflow publica um resumo na aba **Actions** e armazena o relatório HTML como artefato por até 30 dias. Em caso de falha, também disponibiliza screenshots por até 7 dias. Os artefatos podem ser consultados na execução correspondente, em **Actions → workflow run → Artifacts**.

## Segurança e proteção de dados

Checklist aplicado ao repositório:

- [x] `cypress.env.json` incluído no `.gitignore`.
- [x] `cypress.env.example.json` versionado apenas como modelo, sem credenciais.
- [x] Credenciais do CI configuradas por GitHub Repository Secrets.
- [x] Dados de cadastro automatizado fictícios e e-mails gerados para evitar reutilização nos cenários de sucesso.
- [x] Senhas digitadas pelo Cypress com `{ log: false }` nos comandos correspondentes.
- [x] Evidências devem evitar exposição de dados pessoais reais.

A massa de dados deve permanecer fictícia ou descartável, respeitando os princípios de minimização e proteção de dados da LGPD.

## Rollback da automação e do pipeline

Em caso de falha crítica introduzida por uma alteração recente:

1. Identifique o commit responsável pelo problema no histórico do GitHub.
2. Reverta a alteração com um commit de reversão:

   ```bash
   git revert <HASH_DO_COMMIT>
   ```

3. Envie a reversão para a branch correspondente:

   ```bash
   git push origin <BRANCH>
   ```

4. Acompanhe a nova execução em **Actions** e confirme se o pipeline voltou ao estado estável.

Se o problema estiver restrito ao workflow, restaure a versão estável de `.github/workflows/ci.yml` em vez de reverter alterações não relacionadas à suíte. Se estiver nos testes, reverta o arquivo ou commit que introduziu a falha. Preserve os logs e artefatos da execução problemática para análise antes de realizar novas alterações.

## Uso de IA e Refatoração

Utilizei IA como apoio na revisão e estruturação dos casos de teste funcionais, na análise de trechos HTML, na elaboração dos roteiros de acessibilidade e desempenho e na interpretação dos relatórios Lighthouse. A ferramenta trabalhou exclusivamente com informações fornecidas no chat, sem acesso direto ao ambiente de staging. Também foram utilizadas sugestões de metas de desempenho baseadas nas recomendações do Lighthouse e Core Web Vitals.

Durante o processo, identifiquei e corrigi sugestões que apresentavam comportamentos não confirmados, excesso de escopo, duplicidade de passos, termos diferentes dos utilizados pela plataforma e formatos inadequados. Também ajustei a distribuição da cobertura dos testes e mantive como hipóteses os possíveis problemas que ainda precisavam de validação. Todos os casos foram revisados e executados manualmente por mim no staging, garantindo que os resultados e as evidências correspondessem ao comportamento real da plataforma.

## Estrutura do projeto

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── busca-profissional.feature
│   │   │   └── cadastro.feature
│   │   └── steps/
│   │       ├── busca-profissional.ts
│   │       └── cadastro.ts
│   ├── fixtures/
│   └── support/
│       ├── commands.ts
│       ├── e2e.ts
│       ├── index.d.ts
│       ├── types.ts
│       └── utils.ts
├── .gitignore
├── cypress.config.ts
├── cypress.env.example.json
├── package.json
└── README.md
```

---

**Ambiente de testes:** [Paciente – Staging](https://paciente-staging.lacreisaude.com.br/)
