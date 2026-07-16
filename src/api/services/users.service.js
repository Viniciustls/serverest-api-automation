const AuthClient = require('../client/auth');
const { ENDPOINTS } = require('../../config/constants');

class UsersService {
  constructor() {
    this.client = new AuthClient();
  }

  setAuthToken(token) {
    this.client.setAuthToken(token);
  }

  async getAllUsers(options = {}) {
    const response = await this.client.get(ENDPOINTS.USERS.GET_ALL, {
      query: options,
    });

    return {
      status: response.status,
      data: response.body,
      headers: response.headers,
    };
  }

  async getUserById(userId) {
    const endpoint = ENDPOINTS.USERS.GET_BY_ID.replace(':id', userId);
    const response = await this.client.get(endpoint);

    return {
      status: response.status,
      data: response.body,
      headers: response.headers,
    };
  }

  async createUser(userData) {
    const response = await this.client.post(ENDPOINTS.USERS.CREATE, userData);

    return {
      status: response.status,
      data: response.body,
      headers: response.headers,
      location: response.headers.location,
    };
  }

  async updateUser(userId, userData) {
    const endpoint = ENDPOINTS.USERS.UPDATE.replace(':id', userId);
    const response = await this.client.put(endpoint, userData);

    return {
      status: response.status,
      data: response.body,
      headers: response.headers,
    };
  }

  async deleteUser(userId) {
    const endpoint = ENDPOINTS.USERS.DELETE.replace(':id', userId);
    const response = await this.client.delete(endpoint);

    return {
      status: response.status,
      data: response.body,
      headers: response.headers,
    };
  }

  extractIdFromLocation(location) {
    if (!location) return null;

    const matches = location.match(/\/usuarios\/([a-zA-Z0-9]+)/);
    return matches ? matches[1] : null;
  }
}

module.exports = UsersService;
