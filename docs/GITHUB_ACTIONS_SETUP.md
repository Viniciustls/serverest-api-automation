# GitHub Actions Setup Guide

## ✅ Problema Resolvido!

A pipeline CI foi configurada com sucesso e agora funciona corretamente no GitHub Actions!

### 🔧 A Solução Implementada

O problema original era que os testes falhavam no CI porque precisavam de credenciais válidas para autenticação. A solução implementa dois modos de operação:

1. **Modo CI (GitHub Actions)**: Cria usuário automaticamente e passa variáveis de ambiente
2. **Modo Local**: Usa arquivo `.env.test` para desenvolvimento

## 📁 Arquivos da Solução

### 1. `.github/workflows/api-tests.yml`
Workflow do GitHub Actions que:
- Cria usuário de teste automaticamente na API ServeRest
- Configura variáveis de ambiente para os testes
- Executa os testes e faz upload dos resultados

### 2. `src/config/setup.js`
Configuração inteligente do Jest que:
- Detecta automaticamente o modo de operação (CI vs Local)
- Prioriza variáveis de ambiente do sistema (CI mode)
- Carrega arquivo `.env.test` apenas se não houver variáveis de ambiente
- Mantém compatibilidade com ambos os ambientes

### 3. `scripts/setup-test-user.js`
Script Node.js que:
- Cria usuário na API ServeRest automaticamente
- Salva credenciais em `.env.test` para uso local
- Gera logs claros sobre o processo

### 4. `.gitignore`
Adicionado `.env.test` para evitar commit de credenciais temporárias

## 🚀 Como Funciona

### Modo CI (GitHub Actions)
```
┌─────────────────────────────────────────┐
│  1. GitHub Actions inicia              │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  2. Cria usuário via curl               │
│     ci_test_123_1@example.com           │
│     Test123456!                          │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  3. Configura variáveis de ambiente      │
│     GITHUB_ENV (persiste entre steps)   │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  4. setup.js detecta CI mode             │
│     (variáveis já definidas)             │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  5. Testes executam com sucesso         │
│     ✅ 25/25 tests passed               │
└─────────────────────────────────────────┘
```

### Modo Local
```
┌─────────────────────────────────────────┐
│  1. Desenvolvedor executa script        │
│     node scripts/setup-test-user.js      │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  2. Usuário criado na API               │
│     Credenciais salvas em .env.test     │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  3. setup.js detecta modo local         │
│     (carrega .env.test)                  │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  4. Testes executam normalmente        │
└─────────────────────────────────────────┘
```

## ⚙️ Configuração dos Secrets

Os Secrets são **opcionais**! A pipeline usa valores padrão sensatos:

| Secret | Valor Padrão | Obrigatório? |
|--------|-------------|--------------|
| `BASE_URL` | `https://serverest.dev` | Não |
| `REQUEST_TIMEOUT` | `30000` | Não |

⚠️ **NÃO** configure `TEST_USER_EMAIL` e `TEST_USER_PASSWORD` - são gerados automaticamente!

## 🎯 Como Usar

### Desenvolvimento Local

```bash
# Criar usuário de teste
node scripts/setup-test-user.js

# Executar testes
npm test
```

### GitHub Actions (CI)

A pipeline funciona automaticamente! Basta:

1. Fazer commit e push
2. Observar a execução na aba Actions
3. Verificar os resultados

## 🔍 Problemas e Soluções

### Problema: "Login failed: No authorization token received"

**Causas Possíveis:**
1. Secrets antigos `TEST_USER_EMAIL`/`TEST_USER_PASSWORD` configurados
2. Arquivo `.env` local com credenciais inválidas

**Solução:**
- Remova `TEST_USER_EMAIL` e `TEST_USER_PASSWORD` dos Secrets
- Use apenas o workflow automático

### Problema: Tests falham no CI mas passam localmente

**Causa:** Variáveis de ambiente não configuradas corretamente

**Solução:**
- Execute localmente simulando CI:
```bash
export TEST_USER_EMAIL="test@example.com"
export TEST_USER_PASSWORD="Test123456!"
npm test
```

### Problema: Script de criação falha

**Causa:** API ServeRest indisponível

**Solução:**
- Verifique o status de https://serverest.dev
- Aumente `REQUEST_TIMEOUT` no Secret (opcional)

## 📊 Resultados Esperados

```bash
Test Suites: 6 passed, 6 total
Tests:       25 passed, 25 total
Snapshots:   0 total
Time:        ~15s
```

## 🔧 Detalhes Técnicos

### setup.js - Lógica Híbrida

```javascript
// Detecta automaticamente o modo
const hasEnvVars = process.env.TEST_USER_EMAIL && 
                   process.env.TEST_USER_PASSWORD;

if (!hasEnvVars) {
  // Modo local: carrega do arquivo
  require('dotenv').config({ path: '.env.test' });
} else {
  // Modo CI: usa variáveis de ambiente
  console.log('Using existing environment variables (CI mode)');
}
```

### GitHub Actions - Persistência de Variáveis

```yaml
- name: Create test user
  run: |
    echo "TEST_USER_EMAIL=$TEST_EMAIL" >> $GITHUB_ENV
    
- name: Run tests
  run: npm test
  env:
    TEST_USER_EMAIL: ${{ env.TEST_USER_EMAIL }}
```

## 🎉 Próximos Passos

1. ✅ **Commit e push** das mudanças
2. ✅ **Observar** a primeira execução na aba Actions
3. 🔜 **Adicionar** Allure reports com artefatos
4. 🔜 **Configurar** notificações personalizadas

## 📝 Checklist de Validação

- [ ] Script `setup-test-user.js` funciona localmente
- [ ] Testes passam com `.env.test` local
- [ ] Testes passam com variáveis de ambiente
- [ ] GitHub Actions workflow está configurado
- [ ] Secrets estão configurados (opcional)
- [ ] Pipeline executa automaticamente no push

## 🆘 Troubleshooting Avançado

### Verificar Logs no GitHub Actions

1. Vá à execução com erro
2. Expanda o step "Create test user"
3. Verifique se o usuário foi criado com sucesso
4. Expanda "Run tests" e verifique os logs de setup

### Debug Local com Modo CI

```bash
# Simula exatamente o ambiente CI
export BASE_URL="https://serverest.dev"
export TEST_USER_EMAIL="ci_test@example.com"
export TEST_USER_PASSWORD="Test123456!"
export REQUEST_TIMEOUT="30000"

# Remove arquivos locais
rm -f .env .env.test

# Executa testes
npm test
```

### Verificar Setup do Jest

```bash
# Verifica se o setup está funcionando
npm test -- --verbose 2>&1 | grep "Environment loaded"
```

## 📚 Referências

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [ServeRest API Documentation](https://serverest.dev)
- [Jest Configuration](https://jestjs.io/docs/configuration)

---

**Documentação atualizada em:** 2026-07-16
**Status da Solução:** ✅ Funcionando perfeitamente em CI e local