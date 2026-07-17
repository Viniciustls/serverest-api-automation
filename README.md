# ServeRest API Automation

Projeto de automação de testes para a API ServeRest (https://serverest.dev). A suíte cobre os endpoints de autenticação e CRUD de usuários, validando cenários positivos, negativos e de contrato.

## Tecnologias Utilizadas

- Node.js
- Jest (framework de testes)
- Supertest (requisições HTTP)
- Faker.js (geração de dados de teste)
- Allure Report (relatórios de teste)
- GitHub Actions (CI/CD)

## Estrutura do Projeto

```
serverest-api-automation/
├── src/
│   ├── api/
│   │   ├── client/          # Clientes HTTP (Base, Auth)
│   │   └── services/        # Services (Auth, Users)
│   ├── config/              # Configurações e constantes
│   ├── factories/           # Factories para dados de teste
│   ├── helpers/             # Helpers auxiliares
│   ├── schemas/             # Schemas de validação
│   └── tests/               # Suítes de testes
│       ├── auth/            # Testes de autenticação
│       └── users/           # Testes de usuários
├── scripts/
│   └── setup-test-user.js   # Script de criação de usuário
├── docs/                    # Documentação adicional
└── .github/workflows/       # Workflows do GitHub Actions
```

## Configuração do Ambiente

### Pré-requisitos

- Node.js 18.x ou superior
- npm 9.x ou superior

### Instalação

```bash
# Clone do repositório
git clone <url-do-repositorio>
cd serverest-api-automation

# Instalação das dependências
npm install
```

### Configuração das Variáveis de Ambiente

O projeto utiliza variáveis de ambiente para configuração. Crie um arquivo `.env` na raiz do projeto:

```env
BASE_URL=https://serverest.dev
TEST_USER_EMAIL=seu_email@aqui.com
TEST_USER_PASSWORD=sua_senha_aqui
REQUEST_TIMEOUT=30000
```

### Criação Automática de Usuário de Teste

Alternativamente, você pode utilizar o script `setup-test-user.js` para criar um usuário automaticamente na API ServeRest:

```bash
node scripts/setup-test-user.js
```

Este script:
1. Cria um usuário na API ServeRest
2. Gera o arquivo `.env.test` com as credenciais
3. Exibe confirmação da criação bem-sucedida

O arquivo `.env.test` tem prioridade sobre o `.env` quando ambos existem.

## Como Executar os Testes

### Execução Completa

```bash
# Criar usuário e executar testes
node scripts/setup-test-user.js
npm test
```

### Scripts Disponíveis

```bash
# Executar todos os testes
npm test

# Modo watch (re-executa ao salvar)
npm run test:watch

# Executar com coverage de código
npm run test:coverage

# Executar testes e gerar relatório Allure
npm run test:allure

# Abrir relatório Allure no navegador
npm run allure:open
```

### Execução de Suíte Específica

```bash
# Apenas autenticação
npm test -- src/tests/auth/login.spec.js

# Apenas criação de usuários
npm test -- src/tests/users/create-user.spec.js

# Apenas listagem de usuários
npm test -- src/tests/users/get-users.spec.js

# Apenas busca por ID
npm test -- src/tests/users/get-user-by-id.spec.js

# Apenas atualização
npm test -- src/tests/users/update-user.spec.js

# Apenas exclusão
npm test -- src/tests/users/delete-user.spec.js
```

## Casos de Teste Implementados

### POST /login - Autenticação

**Arquivo:** `src/tests/auth/login.spec.js`

**Cenários:**

1. Login com credenciais válidas
   - Verifica que o login é bem-sucedido
   - Confirma que o token JWT é retornado
   - Valida que o token tem formato `Bearer {token}`

2. Estrutura do token JWT
   - Verifica que o token possui 3 partes separadas por pontos
   - Confirma que começa com "Bearer "

3. Credenciais inválidas
   - Testa falha com email/senha incorretos
   - Verifica que erro é retornado adequadamente

### POST /usuarios - Criação de Usuários

**Arquivo:** `src/tests/users/create-user.spec.js`

**Cenários positivos:**

1. Cadastro com dados válidos
   - Usuário é criado com sucesso
   - ID é retornado na resposta
   - Mensagem de sucesso é exibida

2. Cadastro de usuário administrador
   - Usuário com `administrador: "true"` é criado
   - Permissões são aplicadas corretamente

3. Cadastro de usuário não administrador
   - Usuário com `administrador: "false"` é criado
   - Permissões limitadas são aplicadas

**Cenários negativos:**

1. Email duplicado
   - Não permite cadastro com email já utilizado
   - Retorna erro 400 com mensagem "Este email já está sendo usado"

2. Payload vazio
   - Rejeita cadastro sem dados
   - Valida campos obrigatórios

3. Ausência de email
   - Rejeita cadastro sem campo email
   - Valida presença do campo obrigatório

4. Email com formato inválido
   - Rejeita emails mal formatados
   - Valida formato do campo email

5. Campo administrador inválido
   - Rejeita valores inválidos para administrador
   - Valida tipo do campo

### GET /usuarios - Listagem de Usuários

**Arquivo:** `src/tests/users/get-users.spec.js`

**Cenários positivos:**

1. Listar todos os usuários
   - Retorna lista completa de usuários
   - Valida campo `quantidade`
   - Verifica que `usuarios` é um array
   - Confirma que `quantidade` == `usuarios.length`

2. Filtrar por email
   - Busca usuário específico por email
   - Retorna apenas 1 resultado
   - Confirma que o email corresponde

3. Filtrar administradores
   - Lista apenas usuários com `administrador: "true"`
   - Todos os resultados são administradores

4. Email inexistente
   - Busca por email não cadastrado
   - Retorna lista vazia
   - Quantidade é 0

**Cenários de contrato:**

1. Estrutura da resposta
   - Verifica campos `quantidade` e `usuarios`
   - Valida schema dos usuários (_id, nome, email, password, administrador)

### GET /usuarios/{id} - Busca por ID

**Arquivo:** `src/tests/users/get-user-by-id.spec.js`

**Cenários positivos:**

1. Buscar usuário existente
   - Retorna usuário com ID válido
   - Todos os campos estão presentes
   - Status HTTP 200

**Cenários negativos:**

1. Buscar usuário inexistente
   - Retorna erro 400 para ID inválido
   - Mensagem "Usuário não encontrado"

**Cenários de contrato:**

1. Resposta de sucesso
   - Schema completo do usuário
   - Tipos dos campos validados

2. Resposta de erro
   - Estrutura de erro consistente
   - Mensagem descritiva

### PUT /usuarios/{id} - Atualização de Usuários

**Arquivo:** `src/tests/users/update-user.spec.js`

**Cenários positivos:**

1. Alterar usuário existente
   - Atualiza dados de usuário válido
   - Confirma que dados foram atualizados
   - Mensagem "Registro alterado com sucesso"

2. Criar usuário se ID não existir
   - Comportamento específico do PUT
   - Se ID não existe, cria novo usuário
   - Status HTTP 201

**Cenários negativos:**

1. Email duplicado na atualização
   - Não permite atualizar com email de outro usuário
   - Retorna erro 400
   - Mensagem "Este email já está sendo usado"

### DELETE /usuarios/{id} - Exclusão de Usuários

**Arquivo:** `src/tests/users/delete-user.spec.js`

**Cenários positivos:**

1. Excluir usuário existente
   - Remove usuário com sucesso
   - Status HTTP 200
   - Mensagem "Registro excluído com sucesso"

**Cenários negativos:**

1. Excluir usuário inexistente
   - Retorna status 200
   - Mensagem "Nenhum registro excluído"
   - Tratamento gracioso de erro

## Integração Contínua (CI)

O projeto utiliza GitHub Actions para execução automática dos testes.

### Workflow Configurado

**Arquivo:** `.github/workflows/api-tests.yml`

**Disparadores:**
- Push para branches `main` e `develop`
- Pull requests para branches `main` e `develop`

**Processo:**

1. **Setup do ambiente**
   - Checkout do código
   - Configuração Node.js 20.x
   - Instalação das dependências (`npm ci`)

2. **Criação de usuário de teste**
   - Gera credenciais únicas para cada execução
   - Cria usuário na API ServeRest via curl
   - Configura variáveis de ambiente

3. **Execução dos testes**
   - Executa `npm test`
   - Gera resultados em `allure-results/`

4. **Upload de artefatos**
   - Publica `allure-results/` como artefato
   - Disponível por 30 dias
   - Mantido mesmo quando testes falham

### Acesso aos Artefatos

1. Acesse o repositório no GitHub
2. Clique na aba **Actions**
3. Selecione uma execução do workflow
4. Na seção **Artifacts**, clique em **allure-results**

### Visualização dos Relatórios

**Localmente:**

```bash
npm run test:allure
npm run allure:open
```

**Via GitHub Actions:**

1. Baixe o artefato `allure-results`
2. Descompacte: `unzip allure-results.zip -d allure-results-ci`
3. Gere o relatório: `allure generate allure-results-ci -o allure-report-ci --clean`
4. Abra: `allure open allure-report-ci`

## Documentação Adicional

- [Como Executar os Testes Localmente](docs/LOCAL_SETUP.md)
- [Configuração do GitHub Actions](docs/GITHUB_ACTIONS_SETUP.md)
- [Relatórios Allure](docs/ALLURE_REPORTS.md)

## Status Atual

- Total de testes: 25
- Suítes de testes: 6