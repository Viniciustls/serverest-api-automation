const { describe, test, expect, beforeAll } = require('@jest/globals');
const AuthService = require('../../api/services/auth.service');
const { HTTP_STATUS } = require('../../config/constants');

describe('POST /login - Autenticação (Simplificado)', () => {
  let authService;

  beforeAll(() => {
    authService = new AuthService();
  });

  describe('Essencial - Obter Token JWT', () => {
    test('Deve fazer login com credenciais válidas e obter token', async () => {
      const credentials = {
        email: process.env.TEST_USER_EMAIL,
        password: process.env.TEST_USER_PASSWORD,
      };

      const response = await authService.login(credentials);

      expect(response.success).toBe(true);
      expect(response.token).toBeDefined();
      expect(response.token).toMatch(/^Bearer .+/);
      expect(response.message).toBeDefined();
    });

    test('Deve retornar token JWT válido', async () => {
      const response = await authService.login();

      const token = response.token.replace('Bearer ', '');

      const tokenParts = token.split('.');
      expect(tokenParts).toHaveLength(3);
      expect(response.token.startsWith('Bearer ')).toBe(true);
    });
  });

  describe('Validação Básica', () => {
    test('Deve falhar com credenciais inválidas', async () => {
      const credentials = {
        email: 'email_incorreto@test.com',
        password: 'senha_errada',
      };

      await expect(authService.login(credentials)).rejects.toThrow();
    });
  });
});