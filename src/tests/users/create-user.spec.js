const { describe, test, expect, beforeAll, afterEach } = require('@jest/globals');
const UsersService = require('../../api/services/users.service');
const AuthService = require('../../api/services/auth.service');
const UserFactory = require('../../factories/user.factory');
const { HTTP_STATUS } = require('../../config/constants');

describe('POST /usuarios - Criar Usuário', () => {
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

  const expectSuccessfulCreation = (response) => {
    expect(response.status).toBe(HTTP_STATUS.CREATED);
    expect(response.data).toEqual(
      expect.objectContaining({
        _id: expect.any(String),
        message: 'Cadastro realizado com sucesso',
      })
    );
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
    test('Deve cadastrar usuário com dados válidos', async () => {
      const validUser = userFactory.createValidUser();
      const response = await createUserAndTrack(validUser);
      expectSuccessfulCreation(response);
    });

    test('Deve cadastrar usuário administrador', async () => {
      const adminUser = userFactory.createAdminUser();
      const response = await createUserAndTrack(adminUser);
      expectSuccessfulCreation(response);
    });

    test('Deve cadastrar usuário não administrador', async () => {
      const regularUser = userFactory.createRegularUser();
      const response = await createUserAndTrack(regularUser);
      expectSuccessfulCreation(response);
    });
  });

  describe('Cenários Negativos', () => {
    test('Não deve cadastrar usuário com email já utilizado', async () => {
      const user = userFactory.createValidUser();
      await createUserAndTrack(user);

      const duplicateEmailUser = {
        ...user,
      };

      const response = await usersService.createUser(duplicateEmailUser);

      expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
      expect(response.data).toHaveProperty('message');
      expect(response.data.message).toBe('Este email já está sendo usado');
    });

    test('Não deve cadastrar usuário com payload vazio', async () => {
      const response = await usersService.createUser({});
      expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    });

    test('Não deve cadastrar usuário sem email', async () => {
      const invalidUser = userFactory.createInvalidUser('missing-email');
      const response = await usersService.createUser(invalidUser);
      expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    });

    test('Não deve cadastrar usuário com email inválido', async () => {
      const invalidUser = userFactory.createInvalidUser('invalid-email-format');
      const response = await usersService.createUser(invalidUser);
      expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    });

    test('Não deve cadastrar usuário com administrador inválido', async () => {
      const invalidUser = userFactory.createInvalidUser('invalid-administrador');
      const response = await usersService.createUser(invalidUser);
      expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    });
  });
});
