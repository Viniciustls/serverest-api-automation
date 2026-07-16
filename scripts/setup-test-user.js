/**
 * Script para criar um usuário de teste na API ServeRest
 * Este script é usado na pipeline CI para criar credenciais válidas
 * E salva as credenciais em um arquivo .env.test para uso nos testes
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const BASE_URL = process.env.BASE_URL || 'https://serverest.dev';
const TEST_EMAIL = process.env.TEST_USER_EMAIL || `test_user_${Date.now()}@example.com`;
const TEST_PASSWORD = process.env.TEST_USER_PASSWORD || 'Test123456!';
const REQUEST_TIMEOUT = process.env.REQUEST_TIMEOUT || '30000';

console.log('=== SETUP TEST USER ===');
console.log('BASE_URL:', BASE_URL);
console.log('TEST_USER_EMAIL:', TEST_EMAIL);
console.log('REQUEST_TIMEOUT:', REQUEST_TIMEOUT);

const createTestUser = () => {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      nome: 'Test User CI',
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
      administrador: 'true',
    });

    const url = new URL(BASE_URL);
    const options = {
      hostname: url.hostname,
      port: 443,
      path: '/usuarios',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length,
      },
    };

    console.log('Making request to:', `${options.hostname}:${options.port}${options.path}`);

    const req = https.request(options, (res) => {
      let body = '';

      res.on('data', (chunk) => {
        body += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(body);

          if (res.statusCode === 201) {
            console.log('✅ Usuário de teste criado com sucesso!');
            console.log(`ID: ${response._id}`);
            console.log(`Email: ${TEST_EMAIL}`);

            // Criar arquivo .env.test com as credenciais
            const envContent = `BASE_URL=${BASE_URL}
TEST_USER_EMAIL=${TEST_EMAIL}
TEST_USER_PASSWORD=${TEST_PASSWORD}
REQUEST_TIMEOUT=${REQUEST_TIMEOUT}
`;

            const envPath = path.join(__dirname, '..', '.env.test');
            console.log('Writing to:', envPath);

            fs.writeFileSync(envPath, envContent, 'utf8');

            // Verificar se o arquivo foi criado
            if (fs.existsSync(envPath)) {
              console.log('✅ Arquivo .env.test criado com sucesso!');
              console.log('Size:', fs.statSync(envPath).size, 'bytes');
            } else {
              console.error('❌ Arquivo .env.test não foi criado!');
              reject(new Error('Failed to create .env.test file'));
              return;
            }

            resolve({
              success: true,
              email: TEST_EMAIL,
              password: TEST_PASSWORD,
              userId: response._id,
            });
          } else {
            console.error('❌ Erro ao criar usuário de teste:');
            console.error('Status:', res.statusCode);
            console.error('Response:', JSON.stringify(response, null, 2));
            reject(new Error(`Failed to create user: ${response.message}`));
          }
        } catch (error) {
          reject(error);
        }
      });
    });

    req.on('error', (error) => {
      console.error('❌ Request error:', error.message);
      reject(error);
    });

    req.write(data);
    req.end();
  });
};

// Executar se chamado diretamente
if (require.main === module) {
  createTestUser()
    .then(() => {
      console.log('=== SETUP COMPLETE ===');
      process.exit(0);
    })
    .catch((error) => {
      console.error('=== SETUP FAILED ===');
      console.error('Error:', error.message);
      process.exit(1);
    });
}

module.exports = { createTestUser };