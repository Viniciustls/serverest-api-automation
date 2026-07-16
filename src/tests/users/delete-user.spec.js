const { describe, test, expect, beforeAll, afterEach } = require('@jest/globals');
const UsersService = require('../../api/services/users.service');
const AuthService = require('../../api/services/auth.service');
const UserFactory = require('../../factories/user.factory');
const { HTTP_STATUS } = require('../../config/constants');
const { faker } = require('@faker-js/faker');

describe('DELETE /usuarios/{id} - Excluir Usuário', () => {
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
    test('Deve excluir usuário existente com sucesso', async () => {
      const user = userFactory.createValidUser();
      const createdUser = await createUserAndTrack(user);
      const userId = createdUser.data._id;

      const response = await usersService.deleteUser(userId);

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(response.data.message).toBe('Registro excluído com sucesso');

      const index = createdUserIds.indexOf(userId);
      if (index > -1) {
        createdUserIds.splice(index, 1);
      }
    });
  });

  describe('Cenários Negativos', () => {
    test('Deve tratar exclusão de usuário inexistente', async () => {
      const nonExistentId = faker.string.alphanumeric(16);

      const response = await usersService.deleteUser(nonExistentId);

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(response.data.message).toBe('Nenhum registro excluído');
    });
  });
});