# 📊 Como Ver o Relatório Allure

## Método Rápido (Uma Linha)

```bash
rm -f .env.test && node scripts/setup-test-user.js && npm run test:allure && npm run allure:open
```

Isso vai:
1. ✅ Limpar arquivos antigos
2. ✅ Criar usuário de teste
3. ✅ Executar testes
4. ✅ Gerar relatório HTML
5. ✅ Abrir automaticamente no navegador

---

## Método Passo a Passo

### 1. Gerar os Resultados

```bash
# Criar usuário de teste
node scripts/setup-test-user.js

# Executar testes
npm test
```

### 2. Gerar o Relatório HTML

```bash
npm run test:allure
```

**Saída esperada:**
```
Report successfully generated to allure-report
```

### 3. Abrir no Navegador

```bash
npm run allure:open
```

**Isso abre automaticamente:**
```
http://localhost:PORT/allure-report
```

Ou abra manualmente:
```
file:///caminho/para/projeto/allure-report/index.html
```

---

## 🎯 O Que Você Vai Ver

### Dashboard Principal

```
┌─────────────────────────────────────────┐
│  Allure Report                           │
│                                          │
│  📊 Total de Testes: 25                 │
│  ✅ Passados: 25                         │
│  ❌ Falhados: 0                          │
│                                          │
│  🕐 Tempo Total: ~15s                    │
│                                          │
│  Suítes de Testes:                       │
│  ├─ POST /usuarios - Criar Usuário      │
│  ├─ GET /usuarios - Listar Usuários     │
│  ├─ PUT /usuarios/{id} - Editar         │
│  ├─ DELETE /usuarios/{id} - Excluir     │
│  ├─ GET /usuarios/{id} - Buscar         │
│  └─ POST /login - Autenticação          │
└─────────────────────────────────────────┘
```

### Informações Disponíveis

- ✅ **Status de cada teste** (passou/falhou)
- ✅ **Tempo de execução** individual e total
- ✅ **Detalhes de cada teste** (request/response)
- ✅ **Histórico** de execuções anteriores
- ✅ **Gráficos** e estatísticas
- ✅ **Categorias** de defeitos (se houver falhas)

---

## Método 2: Via GitHub Actions (CI)

### Passo 1: Acessar a Pipeline

1. Vá ao repositório no GitHub
2. Clique na aba **Actions**
3. Selecione uma execução (workflow run)

### Passo 2: Baixar Artefatos

1. Role até o final da página
2. Encontre a seção **Artifacts**
3. Clique em **allure-results**

### Passo 3: Gerar Relatório Localmente

```bash
# Descompactar artefato baixado
unzip allure-results.zip -d allure-results-ci

# Gerar relatório HTML
allure generate allure-results-ci -o allure-report-ci --clean

# Abrir no navegador
allure open allure-report-ci
```

---

## 📂 Estrutura de Arquivos

### Após Executar os Testes

```
serverest-api-automation/
├── allure-results/          # Resultados brutos (JSON)
│   ├── *.json              # Resultados dos testes
│   ├── categories.json     # Categorias de defeitos
│   └── executor.json       # Informações da execução
├── allure-report/          # Relatório HTML (gerado)
│   ├── index.html          # 📄 Página principal
│   ├── data/               # Dados do relatório
│   ├── styles/             # Estilos CSS
│   └── widgets/            # Componentes visuais
└── .env.test               # Credenciais temporárias
```

---

## 🔧 Troubleshooting

### Problema: "allure: command not found"

**Solução:**
```bash
# Verificar instalação
npm list allure-commandline

# Reinstalar se necessário
npm install
```

### Problema: Relatório vazio

**Solução:**
```bash
# Verificar se allure-results existe
ls -la allure-results/

# Reexecutar testes
npm test

# Gerar relatório novamente
npm run test:allure
```

### Problema: Porta já em uso

**Solução:**
```bash
# Usar porta diferente
allure open allure-report -p 8081
```

---

## 📱 Screenshots do Relatório

### Página Principal
- Dashboard com estatísticas gerais
- Gráficos de pizza/barra
- Lista de suítes de testes

### Detalhes do Teste
- Request/response HTTP
- Tempo de execução
- Steps executados
- Logs e metadados

### Histórico
- Tendências de execução
- Comparação entre execuções
- Taxa de sucesso ao longo do tempo

---

## 🎯 Comandos Rápidos

```bash
# Executar testes e ver relatório (recomendado)
npm run test:allure && npm run allure:open

# Apenas gerar relatório (sem executar testes)
allure generate allure-results -o allure-report --clean

# Abrir relatório existente
npm run allure:open

# Limpar tudo e começar do zero
rm -rf allure-results allure-report .env.test
node scripts/setup-test-user.js
npm run test:allure
```

---

## 💡 Dicas

### Durante Desenvolvimento

```bash
# Modo watch (re-executa ao salvar)
npm run test:watch

# Depois gerar relatório
npm run test:allure
```

### Antes de Commit

```bash
# Limpar e recriar tudo
rm -rf allure-results allure-report .env.test
node scripts/setup-test-user.js
npm run test:allure
npm run allure:open
```

### Para Compartilhar

```bash
# Gerar relatório estático
allure generate allure-results -o allure-report --clean

# Compartilhar a pasta allure-report/
# Outras pessoas podem abrir index.html diretamente
```

---

## 🔗 Links Úteis

- [Allure Documentation](https://docs.qameta.io/allure/)
- [Projeto no GitHub](link-do-seu-repositorio)

---

**Dica final:** Execute `npm run test:allure && npm run allure:open` sempre que quiser ver os resultados mais recentes! 🚀