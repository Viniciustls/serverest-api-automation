const { describe, test, expect, beforeAll, afterEach } = require('@jest/globals');
const UsersService = require('../../api/services/users.service');
const AuthService = require('../../api/services/auth.service');
const UserFactory = require('../../factories/user.factory');
const { HTTP_STATUS } = require('../../config/constants');

describe('GET /usuarios - Listar Usuários', () => {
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
    test('Deve listar todos os usuários com sucesso', async () => {
      await createUserAndTrack(userFactory.createValidUser());
      await createUserAndTrack(userFactory.createValidUser());

      const response = await usersService.getAllUsers();

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(response.data).toHaveProperty('quantidade');
      expect(response.data).toHaveProperty('usuarios');
      expect(Array.isArray(response.data.usuarios)).toBe(true);
      expect(response.data.quantidade).toBe(response.data.usuarios.length);
    });
  });

  describe('Cenários de Busca e Filtros', () => {
    test('Deve filtrar usuários por email', async () => {
      const user = userFactory.createValidUser();
      await createUserAndTrack(user);

      const response = await usersService.getAllUsers({
        email: user.email,
      });

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(response.data.quantidade).toBe(1);
      expect(response.data.usuarios[0].email).toBe(user.email);
    });

    test('Deve listar apenas usuários administradores', async () => {
      await createUserAndTrack(userFactory.createAdminUser());

      const response = await usersService.getAllUsers({
        administrador: 'true',
      });

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(
        response.data.usuarios.every((user) => user.administrador === 'true')
      ).toBe(true);
    });

    test('Deve retornar lista vazia para um email inexistente', async () => {
      const response = await usersService.getAllUsers({
        email: 'email-inexistente-teste@email.com',
      });

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(response.data.quantidade).toBe(0);
      expect(response.data.usuarios).toEqual([]);
    });
  });

  describe('Cenários de Contrato', () => {
    test('Deve validar o contrato da resposta', async () => {
      await createUserAndTrack(userFactory.createValidUser());

      const response = await usersService.getAllUsers();

      expect(response.data).toHaveProperty('quantidade');
      expect(response.data).toHaveProperty('usuarios');

      if (response.data.usuarios.length > 0) {
        const firstUser = response.data.usuarios[0];
        expect(firstUser).toEqual(
          expect.objectContaining({
            _id: expect.any(String),
            nome: expect.any(String),
            email: expect.any(String),
            password: expect.any(String),
            administrador: expect.any(String),
          })
        );
      }
    });
  });
});
