const { describe, test, expect, beforeAll, afterEach } = require('@jest/globals');
const UsersService = require('../../api/services/users.service');
const AuthService = require('../../api/services/auth.service');
const UserFactory = require('../../factories/user.factory');
const { HTTP_STATUS } = require('../../config/constants');
const { faker } = require('@faker-js/faker');

describe('GET /usuarios/{id} - Buscar Usuário', () => {
  let usersService;
  let authService;
  let userFactory;
  let createdUserIds = [];

  const createUserAndTrack = async (userData) => {
    const response = await usersService.createUser(userData);
    if (response.data?._id) {
      createdUserIds.push(response.data._id);
    }
    return response;
  };

  beforeAll(async () => {
    usersService = new UsersService();
    authService = new AuthService();
    userFactory = new UserFactory();

    await authService.login();
    usersService.setAuthToken(authService.getToken());
  });

  afterEach(async () => {
    for (const userId of createdUserIds) {
      try {
        await usersService.deleteUser(userId);
      } catch (error) {
        console.log(`Nota: Usuário ${userId} não pôde ser excluído`);
      }
    }
    createdUserIds = [];
  });

  describe('Cenários Positivos', () => {
    test('Deve buscar um usuário existente pelo ID', async () => {
      const user = userFactory.createValidUser();
      const createdUser = await createUserAndTrack(user);

      const response = await usersService.getUserById(createdUser.data._id);

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(response.data).toHaveProperty('_id');
      expect(response.data).toHaveProperty('nome');
      expect(response.data).toHaveProperty('email');
      expect(response.data).toHaveProperty('password');
      expect(response.data).toHaveProperty('administrador');
    });
  });

  describe('Cenários Negativos', () => {
    test('Deve retornar erro ao buscar um usuário inexistente', async () => {
      const nonExistentId = faker.string.alphanumeric(16);

      const response = await usersService.getUserById(nonExistentId);

      expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
      expect(response.data.message).toBe('Usuário não encontrado');
    });
  });

  describe('Cenários de Contrato', () => {
    test('Deve validar o contrato da resposta de sucesso', async () => {
      const user = userFactory.createValidUser();
      const createdUser = await createUserAndTrack(user);

      const response = await usersService.getUserById(createdUser.data._id);

      expect(response.data).toEqual(
        expect.objectContaining({
          _id: expect.any(String),
          nome: expect.any(String),
          email: expect.any(String),
          password: expect.any(String),
          administrador: expect.any(String),
        })
      );
    });

    test('Deve validar o contrato da resposta de erro', async () => {
      const nonExistentId = faker.string.alphanumeric(16);

      const response = await usersService.getUserById(nonExistentId);

      expect(response.data).toEqual(
        expect.objectContaining({
          message: expect.any(String),
        })
      );
      expect(response.data.message).toBe('Usuário não encontrado');
    });
  });
});
