const { faker } = require('@faker-js/faker');

class UserFactory {
  constructor() {
    this.usedEmails = new Set();
  }

  createValidUser(overrides = {}) {
    return {
      nome: faker.person.fullName(),
      email: this.generateUniqueEmail(),
      password: faker.internet.password({
        length: 12,
        memorable: false,
      }),
      administrador: faker.datatype.boolean().toString(),
      ...overrides,
    };
  }

  createAdminUser(overrides = {}) {
    return this.createValidUser({
      administrador: 'true',
      ...overrides,
    });
  }

  createRegularUser(overrides = {}) {
    return this.createValidUser({
      administrador: 'false',
      ...overrides,
    });
  }

  generateUniqueEmail() {
    let email;
    let attempts = 0;
    const maxAttempts = 100;

    do {
      const timestamp = Date.now();
      const random = Math.random().toString(36).substring(7);

      email = faker.internet.email({
        firstName: `test_${timestamp}_${random}`,
        lastName: 'user',
        provider: 'example.com',
      }).toLowerCase();

      attempts++;

      if (attempts > maxAttempts) {
        throw new Error('Failed to generate unique email after maximum attempts');
      }
    } while (this.usedEmails.has(email));

    this.usedEmails.add(email);
    return email;
  }

  createInvalidUser(invalidationType = 'missing-nome') {
    const baseUser = this.createValidUser();

    switch (invalidationType) {
      case 'missing-nome':
        delete baseUser.nome;
        break;

      case 'missing-email':
        delete baseUser.email;
        break;

      case 'missing-password':
        delete baseUser.password;
        break;

      case 'missing-administrador':
        delete baseUser.administrador;
        break;

      case 'invalid-email-format':
        baseUser.email = 'invalid-email-format';
        break;

      case 'invalid-email-no-at':
        baseUser.email = 'userexample.com';
        break;

      case 'invalid-email-no-domain':
        baseUser.email = 'user@';
        break;

      case 'short-nome':
        baseUser.nome = 'AB';
        break;

      case 'long-nome':
        baseUser.nome = 'A'.repeat(101);
        break;

      case 'short-password':
        baseUser.password = '12345';
        break;

      case 'invalid-administrador':
        baseUser.administrador = 'maybe';
        break;

      case 'empty-administrador':
        baseUser.administrador = '';
        break;

      case 'malformed-json':
        return null;

      default:
        throw new Error(`Unknown invalidation type: ${invalidationType}`);
    }

    return baseUser;
  }

  createMultipleUsers(count = 10) {
    return Array.from({ length: count }, () => this.createValidUser());
  }

  clearUsedEmails() {
    this.usedEmails.clear();
  }

  createRandomId() {
    return Math.random().toString(36).substring(2, 15);
  }

  getUsedEmail() {
    if (this.usedEmails.size === 0) {
      return null;
    }

    const emailsArray = Array.from(this.usedEmails);
    return emailsArray[Math.floor(Math.random() * emailsArray.length)];
  }
}

module.exports = UserFactory;
