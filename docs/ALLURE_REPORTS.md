# Relatórios Allure - Guia Completo

## 📊 Visão Geral

Este projeto utiliza **Allure Report** para gerar relatórios visuais e detalhados dos testes automatizados da API ServeRest.

## 🏗️ Arquitetura Implementada

### Configuração do Jest

O arquivo `jest.config.js` está configurado com o reporter `jest-allure2-reporter`:

```javascript
reporters: [
  'default',
  ['jest-allure2-reporter', {
    allureResultsPath: 'allure-results',     // Resultados brutos
    allureReportPath: 'allure-report',       // Relatório HTML
    suppressError: false,
  }],
],
```

### Scripts Disponíveis

```json
{
  "test": "jest",                                      // Executa testes + gera resultados
  "test:allure": "jest && allure generate allure-results -o allure-report --clean",
  "allure:open": "allure open allure-report"          // Abre relatório no navegador
}
```

## 💻 Uso Local

### Gerar Relatório Completo

```bash
# 1. Criar usuário de teste
node scripts/setup-test-user.js

# 2. Executar testes e gerar relatório HTML
npm run test:allure

# 3. Abrir relatório no navegador
npm run allure:open
```

### Fluxo Simplificado

```bash
# Uma linha apenas
rm -f .env.test && node scripts/setup-test-user.js && npm run test:allure && npm run allure:open
```

### Estrutura de Arquivos

```
serverest-api-automation/
├── allure-results/          # Resultados brutos (gerados pelo Jest)
│   ├── 04be4830-*.json     # Resultados de testes
│   ├── categories.json     # Categorias de defeitos
│   └── executor.json       # Informações de execução
├── allure-report/          # Relatório HTML (gerado pelo Allure)
│   ├── index.html          # Página principal
│   ├── data/               # Dados do relatório
│   └── styles/             # Estilos CSS
└── .env.test               # Credenciais temporárias
```

## 🚀 Pipeline CI - GitHub Actions

### Configuração Automática

O workflow `.github/workflows/api-tests.yml` está configurado para:

1. **Executar os testes** automaticamente
2. **Gerar resultados** em `allure-results/`
3. **Fazer upload** como artefato do GitHub Actions

### Workflow Implementado

```yaml
- name: Run tests with environment variables
  run: npm test

- name: Upload Allure results
  if: always()                                    # Upload mesmo se falhar
  uses: actions/upload-artifact@v4
  with:
    name: allure-results                           # Nome do artefato
    path: allure-results/                          # Pasta com resultados
    retention-days: 30                             # Retenção por 30 dias
```

### Como Visualizar Artefatos da Pipeline

1. **Acesse a execução da pipeline**
   - Vá ao repositório no GitHub
   - Clique na aba **Actions**
   - Selecione uma execução (workflow run)

2. **Faça download dos artefatos**
   - Role até o final da página
   - Encontre a seção **Artifacts**
   - Clique em **allure-results**

3. **Descompacte e gere o relatório**
   ```bash
   # Descompactar arquivo baixado
   unzip allure-results.zip -d allure-results-ci
   
   # Gerar relatório HTML
   allure generate allure-results-ci -o allure-report-ci --clean
   
   # Abrir no navegador
   allure open allure-report-ci
   ```

## 📦 Onde os Arquivos Ficam Armazenados

### Ambiente Local

| Localização | Conteúdo | Gerado Por |
|------------|----------|-----------|
| `allure-results/` | Resultados brutos (JSON) | Jest + jest-allure2-reporter |
| `allure-report/` | Relatório HTML | Allure Commandline |

### GitHub Actions (Cloud)

| Localização | Conteúdo | Retenção |
|------------|----------|----------|
| **Artifacts** | `allure-results.zip` | 30 dias |
| **Acesso** | Aba Actions → Execução → Artifacts | Download manual |

## 🔧 Troubleshooting

### Relatório não é gerado

**Problema:** Pasta `allure-results/` vazia

**Solução:**
```bash
# Verificar se teste executou
npm test

# Verificar se reporter está configurado
cat jest.config.js | grep allure
```

### Erro ao abrir relatório

**Problema:** Erro "allure: command not found"

**Solução:**
```bash
# Verificar instalação
npm list allure-commandline

# Reinstalar se necessário
npm install --save-dev allure-commandline
```

### Artefatos não aparecem no GitHub

**Problema:** Upload de artefatos falhou

**Solução:**
- Verifique se a pipeline executou completamente
- Confirme que a pasta `allure-results/` foi gerada
- Veja os logs do step "Upload Allure results"

## 📊 Estrutura dos Resultados

### Arquivos em `allure-results/`

```
allure-results/
├── *.json                  # Resultados dos testes
├── categories.json        # Categorias de defeitos
├── environment.json       # Variáveis de ambiente
└── executor.json          # Informações da execução
```

### Informações Incluídas

- ✅ Status dos testes (passou/falhou)
- ✅ Tempo de execução
- ✅ Passos executados
- ✅ Screenshots (se configurado)
- ✅ Logs e metadados
- ✅ Informações de ambiente

## 🎯 Boas Práticas

### Desenvolvimento

```bash
# Modo watch durante desenvolvimento
npm run test:watch

# Gerar relatório ao final
npm run test:allure
```

### Antes de Commit

```bash
# Limpar resultados antigos
rm -rf allure-results/ allure-report/

# Recriar usuário
rm -f .env.test
node scripts/setup-test-user.js

# Executar testes completos
npm run test:allure

# Validar relatório
npm run allure:open
```

### Pipeline

- ✅ Artefatos são mantidos por 30 dias
- ✅ Upload acontece mesmo se testes falharem
- ✅ Nome consistente: `allure-results`

## 🔗 Links Úteis

- [Allure Documentation](https://docs.qameta.io/allure/)
- [jest-allure2-reporter](https://github.com/sebastiandelmarco/jest-allure2-reporter)
- [GitHub Actions Artifacts](https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts)

## 📈 Métricas e Estatísticas

### Informações Disponíveis no Relatório

- **Total de testes:** 25
- **Suítes de testes:** 6
- **Tempo de execução:** ~15s
- **Coverage por módulo:** usuários, auth
- **Histórico de execuções:** (se configurado)

### Exemplo de Relatório

```
Test Suites: 6 passed, 6 total
Tests:       25 passed, 25 total
Time:        15.234 s
```

---

**Documentação atualizada em:** 2026-07-17  
**Status:** ✅ Funcionando perfeitamente local e na CI