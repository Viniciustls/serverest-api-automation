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

const createTestUser = () => {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      nome: 'Test User CI',
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
      administrador: 'true',
    });

    const options = {
      hostname: new URL(BASE_URL).hostname,
      port: 443,
      path: '/usuarios',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length,
      },
    };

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
            fs.writeFileSync(envPath, envContent);

            console.log('📝 Credenciais salvas em .env.test');

            resolve({
              success: true,
              email: TEST_EMAIL,
              password: TEST_PASSWORD,
              userId: response._id,
            });
          } else {
            console.error('❌ Erro ao criar usuário de teste:');
            console.error(JSON.stringify(response, null, 2));
            reject(new Error(`Failed to create user: ${response.message}`));
          }
        } catch (error) {
          reject(error);
        }
      });
    });

    req.on('error', (error) => {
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
      process.exit(0);
    })
    .catch((error) => {
      console.error('Error:', error.message);
      process.exit(1);
    });
}

module.exports = { createTestUser };