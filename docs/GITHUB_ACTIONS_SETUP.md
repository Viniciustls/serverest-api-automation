# GitHub Actions Setup Guide

## Visão Geral

Este documento descreve como configurar e utilizar a pipeline de CI do GitHub Actions para execução automática dos testes de API.

## Workflow Criado

Arquivo: `.github/workflows/api-tests.yml`

A pipeline executa automaticamente os testes em:
- Push para branches `main` e `develop`
- Pull Requests para branches `main` e `develop`

## ✨ Solução Automática de Usuário de Teste

A pipeline cria automaticamente um usuário de teste na API ServeRest antes de executar os testes. Isso resolve o problema de dependência de credenciais pré-existentes.

### Como funciona:

1. **Geração Dinâmica**: Cada execução da CI gera credenciais únicas
2. **Criação Automática**: Um script Node.js cria o usuário na API ServeRest
3. **Execução dos Testes**: Os testes usam essas credenciais para autenticação

## Configuração dos Secrets (Apenas Opcional)

Os Secrets agora são **OPCIONAIS** pois a pipeline usa valores padrão sensatos.

### Secrets Opcionais

| Nome do Secret | Descrição | Valor Padrão |
|----------------|----------|--------------|
| `BASE_URL` | URL base da API ServeRest | `https://serverest.dev` |
| `REQUEST_TIMEOUT` | Timeout para requisições (ms) | `30000` |

⚠️ **NÃO** configure mais `TEST_USER_EMAIL` e `TEST_USER_PASSWORD` - eles são gerados automaticamente!

### Se quiser configurar os Secrets (Opcional)

1. Acesse: **Settings** → **Secrets and variables** → **Actions**
2. Clique em **New repository secret** (apenas para BASE_URL e REQUEST_TIMEOUT)

**Não é necessário configurar TEST_USER_EMAIL e TEST_USER_PASSWORD!**

## Validação da Pipeline

### 1. Verificar se a pipeline está configurada

1. Vá à aba **Actions** no repositório GitHub
2. Você verá o workflow "API Tests" listado
3. A cada push ou PR, uma nova execução será criada

### 2. Validar localmente antes do primeiro commit

```bash
# Teste local para garantir que tudo funciona
npm test

# Testar o script de criação de usuário
node scripts/setup-test-user.js
```

### 3. Validar após o primeiro commit

1. Faça um commit e push
2. Vá à aba **Actions**
3. Clique na execução mais recente
4. Verifique se:
   - O step "Create test user" mostra "✅ Usuário de teste criado com sucesso!"
   - O job "Run API Tests" passa

## Script de Criação de Usuário

Arquivo: `scripts/setup-test-user.js`

Este script Node.js:
- Usa a API nativa `https` do Node.js (sem dependências externas)
- Cria um usuário na API ServeRest
- Gera logs claros sobre o sucesso ou falha
- É executado automaticamente na pipeline antes dos testes

## Possíveis Problemas no Ambiente CI

### 1. **Problema: Script de criação de usuário falha**

**Sintoma:** Step "Create test user" falha

**Possíveis causas e soluções:**
- API ServeRest indisponível: Verifique o status de https://serverest.dev
- Timeout de rede: Aumente `REQUEST_TIMEOUT` no Secret
- Erro de validação: Verifique os logs para detalhes

### 2. **Problema: Credenciais antigas ainda configuradas**

**Sintoma:** Erro "Login failed: No authorization token received"

**Solução:**
- Remova os Secrets `TEST_USER_EMAIL` e `TEST_USER_PASSWORD` do GitHub
- A pipeline usa credenciais geradas automaticamente

### 3. **Problema: npm ci falhando**

**Sintoma:** npm ci falhando

**Solução:**
- Verificar se `package-lock.json` está no repositório
- Executar `npm install` localmente e commitar o `package-lock.json`

### 4. **Problema: Testes que passam localmente mas falham no CI**

**Sintoma:** Testes passam localmente mas falham no CI

**Solução:**
- Execute com `npm ci` localmente para simular o CI
- Verifique se as variáveis de ambiente estão configuradas corretamente
- Verifique os logs detalhados na execução do GitHub Actions

### 5. **Problema: Usuário de teste já existe**

**Sintoma:** Erro "Este email já está sendo usado"

**Solução:**
- A pipeline gera emails únicos usando `github.run_number` e `GITHUB_RUN_ATTEMPT`
- Se o problema persistir, pode haver conflito com execução simultânea
- Adicione mais aleatoriedade ao email no script

## Estrutura do Workflow

```
┌─────────────────────────────────────────┐
│  Trigger: Push/PR para main/develop     │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  1. Checkout do código                   │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  2. Setup Node.js 20.x                  │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  3. Instalar dependências (npm ci)      │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  4. Criar usuário de teste              │
│     (Generate Unique Credentials)       │
│     (Create User in ServeRest API)      │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  5. Executar testes (npm test)          │
│     (Using Dynamic Credentials)         │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  6. Resultado: Success/Fail             │
└─────────────────────────────────────────┘
```

## Boas Práticas

1. **Mantenha o package-lock.json**
   - Sempre commit o package-lock.json após mudanças
   - Isso garante que as mesmas versões sejam instaladas no CI

2. **Use valores padrão sensatos**
   - A pipeline funciona sem Secrets configurados
   - Configure Secrets apenas quando necessário para ambientes específicos

3. **Monitore as execuções**
   - Configure notificações para falhas na pipeline
   - Revise os logs quando testes falharem

4. **Não configure credenciais de teste manualmente**
   - A pipeline gera credenciais automaticamente
   - Isso evita conflitos e problemas de sincronização

## Troubleshooting Avançado

### Pipeline não executa

- Verifique se o arquivo está em `.github/workflows/api-tests.yml`
- Verifique se o branch está correto (main ou develop)
- Verifique se você tem permissão para executar Actions

### Script de criação de usuário falha silenciosamente

- Verifique os logs detalhados do step "Create test user"
- Execute o script localmente para debugar: `node scripts/setup-test-user.js`
- Verifique a conectividade com a API ServeRest

### Testes intermitentes (flaky tests)

- Isso pode ser causado por race conditions ou taxa de limitação da API
- Aumente `REQUEST_TIMEOUT` nos Secrets
- Considere adicionar delays entre testes que modificam dados

## Diferenças em relação à versão anterior

### Antes (Problemático):
- ❌ Requeria configuração manual de TEST_USER_EMAIL e TEST_USER_PASSWORD
- ❌ Dependia de usuário pré-existente na API
- ❌ Falhava se as credenciais não existissem

### Depois (Solução Atual):
- ✅ Cria usuário automaticamente antes dos testes
- ✅ Gera credenciais únicas por execução
- ✅ Não depende de configuração manual
- ✅ Mais robusto e confiável

## Arquivos da Solução

1. **`.github/workflows/api-tests.yml`** - Workflow atualizado
2. **`scripts/setup-test-user.js`** - Script de criação de usuário
3. **`docs/GITHUB_ACTIONS_SETUP.md`** - Esta documentação

## Próximos Passos

Após validar que a pipeline está funcionando corretamente, você pode:

1. Adicionar Allure reports (já configurado no projeto)
2. Configurar upload de artefatos de testes
3. Adicionar jobs em paralelo (lint, typecheck, etc.)
4. Configurar deploy automático em caso de sucesso
5. Adicionar notificações personalizadas

## Suporte

Para problemas ou dúvidas:
- Consulte os logs detalhados na aba Actions
- Execute os testes localmente com `npm ci` para simular o CI
- Verifique a documentação da API ServeRest em https://serverest.dev