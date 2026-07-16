const path = require('path');
const fs = require('fs');

// Determina qual arquivo .env carregar
const envTestPath = path.join(__dirname, '../../.env.test');
const envPath = path.join(__dirname, '../../.env');

// Prioridade: .env.test (CI) > .env (local)
const envFile = fs.existsSync(envTestPath) ? envTestPath : envPath;

require('dotenv').config({
  path: envFile,
  quiet: true,
});

jest.setTimeout(30000);

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});