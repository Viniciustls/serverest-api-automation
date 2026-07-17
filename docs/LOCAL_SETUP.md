# Como Executar os Testes Localmente

Existem **duas formas** de executar os testes localmente:

## Método 1: Script Automático (Recomendado)

Este método cria um usuário automaticamente na API ServeRest e configura as credenciais para você.

### Passos:

```bash
# 1. Criar usuário de teste automaticamente
node scripts/setup-test-user.js

# 2. Executar os testes
npm test
```

### Vantagens:
- ✅ Não precisa cadastrar usuário manualmente
- ✅ Credenciais diferentes a cada execução
- ✅ Funciona imediatamente
- ✅ Arquivo `.env.test` é ignorado pelo git (não expõe credenciais)

### Saída esperada:

```
=== SETUP TEST USER ===
BASE_URL: https://serverest.dev
TEST_USER_EMAIL: test_user_1784216345272@example.com
REQUEST_TIMEOUT: 30000
Making request to: serverest.dev:443/usuarios
✅ Usuário de teste criado com sucesso!
ID: fyBfgunwJkr3rUx1
Email: test_user_1784216345272@example.com
📝 Credenciais salvas em .env.test
=== SETUP COMPLETE ===

> serverest-api-automation@1.0.0 test
> jest

PASS src/tests/users/create-user.spec.js
PASS src/tests/users/get-users.spec.js
PASS src/tests/users/get-user-by-id.spec.js
PASS src/tests/users/update-user.spec.js
PASS src/tests/users/delete-user.spec.js
PASS src/tests/auth/login.spec.js

Test Suites: 6 passed, 6 total
Tests:       25 passed, 25 total
Snapshots:   0 total
Time:        15s
```

## Método 2: Usando Arquivo .env Local

Se você já tem um usuário cadastrado na ServeRest, pode usar o arquivo `.env` local.

### Passos:

```bash
# 1. Editar o arquivo .env com suas credenciais
nano .env
# ou
code .env
```

### Conteúdo do arquivo .env:

```env
# ServeRest API Configuration
BASE_URL=https://serverest.dev

# Test User Credentials (coloque suas credenciais reais)
TEST_USER_EMAIL=seu_email@aqui.com
TEST_USER_PASSWORD=sua_senha_aqui

# Test Execution Settings
REQUEST_TIMEOUT=30000
RATE_LIMIT_DELAY=600

# Reporting
ALLURE_RESULTS_DIR=allure-results
ALLURE_REPORT_DIR=allure-report
```

### Como obter credenciais válidas:

```bash
# Criar um usuário na API ServeRest
curl -X POST https://serverest.dev/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Seu Nome",
    "email": "seu_email@exemplo.com",
    "password": "SuaSenha123!",
    "administrador": "true"
  }'

# Salve o email e senha usados no arquivo .env
```

### Executar os testes:

```bash
npm test
```

## Comparação dos Métodos

| Característica | Método 1 (Script) | Método 2 (.env) |
|----------------|-------------------|------------------|
| **Facilidade** | ✅ Muito fácil | ⚠️ Requer cadastro manual |
| **Segurança** | ✅ Credenciais temporárias | ⚠️ Credenciais no git (se não ignorado) |
| **Isolamento** | ✅ Cada execução é única | ⚠️ Usa mesmo usuário sempre |
| **Recomendado** | ✅ Sim | ⚠️ Apenas para desenvolvimento |

## Troubleshooting Local

### Erro: "Login failed: No authorization token received"

**Problema:** Credenciais inválidas ou usuário não existe

**Solução:**
```bash
# Use o Método 1 (script automático)
rm -f .env .env.test
node scripts/setup-test-user.js
npm test
```

### Erro: "Cannot read property 'BASE_URL' of undefined"

**Problema:** Variáveis de ambiente não configuradas

**Solução:**
```bash
# Verifique se .env.test foi criado
cat .env.test

# Ou crie usuário novamente
node scripts/setup-test-user.js
```

### Erro: Tests falham localmente mas passam no CI

**Problema:** Diferença de ambiente

**Solução:**
```bash
# Limpe arquivos de ambiente
rm -f .env .env.test

# Use apenas o script
node scripts/setup-test-user.js
npm test
```

## Scripts Disponíveis

```bash
# Testes normais
npm test

# Testes em modo watch (re-executa ao salvar)
npm run test:watch

# Testes com coverage
npm run test:coverage

# Testes + Allure report
npm run test:allure

# Abrir report Allure
npm run allure:open
```

## Fluxo Recomendado de Desenvolvimento

```bash
# 1. Crie/altere seus testes
code src/tests/seu-teste.spec.js

# 2. Execute em modo watch durante desenvolvimento
npm run test:watch

# 3. Quando terminar, execute testes completos
rm -f .env.test
node scripts/setup-test-user.js
npm test

# 4. Faça commit e push
git add .
git commit -m "feat: adiciona novos testes"
git push

# 5. Observe a CI executar automaticamente
# Vá ao GitHub → Aba Actions
```

## Dicas Importantes

1. **Sempre use o Método 1 para desenvolvimento**
   - Mais simples e seguro
   - Evita conflitos de credenciais

2. **Nunca commit o arquivo .env**
   - Já está no .gitignore
   - Protege suas credenciais

3. **Limpe .env.test regularmente**
   ```bash
   rm -f .env.test
   ```

4. **Use test:watch durante desenvolvimento**
   - Re-executa automaticamente ao salvar
   - Mais rápido que npm test

5. **Verifique a API antes de executar testes**
   ```bash
   curl https://serverest.dev/usuarios
   ```

## Diferença: Local vs CI

| Ambiente | Arquivo de Configuração | Como Funciona |
|----------|------------------------|---------------|
| **Local (Método 1)** | `.env.test` | Script cria usuário e arquivo |
| **Local (Método 2)** | `.env` | Usa credenciais fixas |
| **CI (GitHub Actions)** | Variáveis de ambiente | Workflow cria usuário automaticamente |

O `setup.js` detecta automaticamente qual modo usar!

---

**Documentação atualizada:** 2026-07-16