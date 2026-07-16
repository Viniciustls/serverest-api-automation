# GitHub Actions Setup Guide

## Visão Geral

Este documento descreve como configurar e utilizar a pipeline de CI do GitHub Actions para execução automática dos testes de API.

## Workflow Criado

Arquivo: `.github/workflows/api-tests.yml`

A pipeline executa automaticamente os testes em:
- Push para branches `main` e `develop`
- Pull Requests para branches `main` e `develop`

## Configuração dos Secrets

### 1. Acesse as configurações do repositório

1. Vá ao repositório no GitHub
2. Clique em **Settings** (Configurações)
3. No menu lateral, clique em **Secrets and variables** → **Actions**
4. Clique em **New repository secret**

### 2. Crie os seguintes Secrets

| Nome do Secret | Descrição | Exemplo de Valor |
|----------------|----------|------------------|
| `BASE_URL` | URL base da API ServeRest | `https://serverest.dev` |
| `TEST_USER_EMAIL` | Email do usuário de teste | `teste@example.com` |
| `TEST_USER_PASSWORD` | Senha do usuário de teste | `senha123` |
| `REQUEST_TIMEOUT` | Timeout para requisições (ms) | `30000` |

**NOTA IMPORTANTE:** Não utilize valores sensíveis ou reais de produção. Crie credenciais específicas para testes.

### 3. Valores Sugeridos

Para a API ServeRest, você pode usar:

```bash
BASE_URL=https://serverest.dev
REQUEST_TIMEOUT=30000
```

Para `TEST_USER_EMAIL` e `TEST_USER_PASSWORD`, você precisa:
1. Criar um usuário na API ServeRest
2. Usar as credenciais desse usuário nos Secrets

## Validação da Pipeline

### 1. Verificar se a pipeline está configurada

1. Vá à aba **Actions** no repositório GitHub
2. Você verá o workflow "API Tests" listado
3. A cada push ou PR, uma nova execução será criada

### 2. Validar localmente antes do primeiro commit

```bash
# Verificar se os testes passam localmente
npm test

# Verificar se as variáveis de ambiente estão configuradas
cat .env
```

### 3. Validar após o primeiro commit

1. Faça um commit e push
2. Vá à aba **Actions**
3. Clique na execução mais recente
4. Verifique se o job "Run API Tests" passou

## Possíveis Problemas no Ambiente CI

### 1. **Variáveis de ambiente não configuradas**

**Sintoma:** Error: Cannot read property 'BASE_URL' of undefined

**Solução:**
- Verifique se todos os Secrets foram criados
- Verifique se os nomes dos Secrets estão exatamente como descritos acima

### 2. **Timeout de testes**

**Sintoma:** Tests falhando por timeout no CI mas não localmente

**Solução:**
- Aumentar `REQUEST_TIMEOUT` nos Secrets
- Verificar conectividade com a API ServeRest

### 3. **Problemas com npm ci**

**Sintoma:** npm ci falhando

**Solução:**
- Verificar se `package-lock.json` está no repositório
- Executar `npm install` localmente e commitar o `package-lock.json`

### 4. **Versão do Node.js**

**Sintoma:** Compatibilidade de versão

**Solução:**
- Atualmente configurado para Node.js 20.x
- Se necessário, ajustar em `.github/workflows/api-tests.yml`

### 5. **Testes que dependem de estado anterior**

**Sintoma:** Testes passam localmente mas falham no CI

**Solução:**
- Verificar se os testes são independentes
- Verificar se há dados específicos que precisam existir

## Boas Práticas

1. **Mantenha os Secrets atualizados**
   - Sempre que as credenciais mudarem, atualize os Secrets

2. **Use credenciais específicas para testes**
   - Nunca use credenciais de produção
   - Crie usuários dedicados para testes

3. **Monitore as execuções**
   - Configure notificações para falhas na pipeline
   - Revise os logs quando testes falharem

4. **Mantenha o package-lock.json**
   - Sempre commit o package-lock.json após mudanças
   - Isso garante que as mesmas versões sejam instaladas no CI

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
│  4. Configurar variáveis de ambiente    │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  5. Executar testes (npm test)          │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│  6. Resultado: Success/Fail             │
└─────────────────────────────────────────┘
```

## Troubleshooting

### Pipeline não executa

- Verifique se o arquivo está em `.github/workflows/api-tests.yml`
- Verifique se o branch está correto (main ou develop)

### Secrets não funcionam

- Verifique se o nome do Secret está exatamente correto
- Verifique se você está usando o repositório correto
- Secrets são sensíveis a maiúsculas/minúsculas

### Testes falham no CI mas passam localmente

- Verifique as variáveis de ambiente
- Execute com `npm ci` localmente para simular o CI
- Verifique se há dependência de timezone ou locale

## Próximos Passos

Após validar que a pipeline está funcionando corretamente, você pode:

1. Adicionar Allure reports
2. Configurar notificações
3. Adicionar jobs em paralelo (lint, typecheck, etc.)
4. Configurar deploy automático em caso de sucesso