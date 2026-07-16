const { describe, test, expect, beforeAll, afterEach } = require('@jest/globals');
const UsersService = require('../../api/services/users.service');
const AuthService = require('../../api/services/auth.service');
const UserFactory = require('../../factories/user.factory');
const { HTTP_STATUS } = require('../../config/constants');
const { faker } = require('@faker-js/faker');

describe('PUT /usuarios/{id} - Editar Usuário', () => {
  let usersService;
  let authService;
  let userFactory;
  let createdUserIds = [];

  // Comportamento específico do PUT: cria usuário se ID não existir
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
    test('Deve alterar um usuário existente com sucesso', async () => {
      const user = userFactory.createValidUser();
      const createdUser = await createUserAndTrack(user);

      const updatedData = userFactory.createValidUser();

      const response = await usersService.updateUser(
        createdUser.data._id,
        updatedData
      );

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(response.data.message).toBe('Registro alterado com sucesso');

      const getResponse = await usersService.getUserById(createdUser.data._id);
      expect(getResponse.data.nome).toBe(updatedData.nome);
      expect(getResponse.data.email).toBe(updatedData.email);
      expect(getResponse.data.administrador).toBe(updatedData.administrador);
    });

    test('Deve criar um usuário quando o ID informado não existir', async () => {
      const nonExistentId = faker.string.alphanumeric(16);
      const userData = userFactory.createValidUser();

      const response = await usersService.updateUser(nonExistentId, userData);

      expect(response.status).toBe(HTTP_STATUS.CREATED);
      expect(response.data.message).toBe('Cadastro realizado com sucesso');
      expect(response.data._id).toEqual(expect.any(String));

      createdUserIds.push(response.data._id);
    });
  });

  describe('Cenários Negativos', () => {
    test('Não deve permitir atualizar usuário utilizando email já cadastrado', async () => {
      const userA = userFactory.createValidUser();
      const userB = userFactory.createValidUser();

      const createdUserA = await createUserAndTrack(userA);
      const createdUserB = await createUserAndTrack(userB);

      const duplicatedEmailData = {
        ...userFactory.createValidUser(),
        email: userA.email,
      };

      const response = await usersService.updateUser(
        createdUserB.data._id,
        duplicatedEmailData
      );

      expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
      expect(response.data.message).toBe('Este email já está sendo usado');
    });
  });
});