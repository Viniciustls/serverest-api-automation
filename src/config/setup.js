const path = require('path');
const fs = require('fs');

// Verificar se já temos variáveis de ambiente definidas (CI environment)
const hasEnvVars = process.env.TEST_USER_EMAIL && process.env.TEST_USER_PASSWORD;

if (!hasEnvVars) {
  // Só carrega do arquivo se não tiver variáveis de ambiente
  const envTestPath = path.join(__dirname, '../../.env.test');
  const envPath = path.join(__dirname, '../../.env');

  // Prioridade: .env.test (CI) > .env (local)
  const envFile = fs.existsSync(envTestPath) ? envTestPath : envPath;

  console.log('Loading environment from:', envFile);

  require('dotenv').config({
    path: envFile,
  });
} else {
  console.log('Using existing environment variables (CI mode)');
}

// Debug: Verificar se as variáveis foram carregadas
console.log('Environment loaded:', {
  BASE_URL: process.env.BASE_URL ? 'SET' : 'NOT SET',
  TEST_USER_EMAIL: process.env.TEST_USER_EMAIL ? 'SET' : 'NOT SET',
  TEST_USER_PASSWORD: process.env.TEST_USER_PASSWORD ? 'SET' : 'NOT SET',
  REQUEST_TIMEOUT: process.env.REQUEST_TIMEOUT ? 'SET' : 'NOT SET',
});

jest.setTimeout(30000);

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});