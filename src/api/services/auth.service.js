const BaseClient = require('../client/base');
const AuthHelper = require('../../helpers/auth.helper');
const config = require('../../config');
const { ENDPOINTS } = require('../../config/constants');

class AuthService {
  constructor() {
    this.client = new BaseClient();
    this.authHelper = new AuthHelper();
  }

  async login(credentials = {}) {
    try {
      const email = credentials.email || config.auth.email;
      const password = credentials.password || config.auth.password;

      const response = await this.client.post(ENDPOINTS.AUTH.LOGIN, {
        email,
        password,
      });

      if (response.status === 200 && response.body.authorization) {
        this.authHelper.setToken(response.body.authorization);

        return {
          success: true,
          token: response.body.authorization,
          message: response.body.message,
        };
      }

      throw new Error('Login failed: No authorization token received');
    } catch (error) {
      throw new Error(`Login error: ${error.message}`);
    }
  }

  async logout() {
    this.authHelper.clearToken();
    return {
      success: true,
      message: 'Logged out successfully',
    };
  }

  async isAuthenticated() {
    return this.authHelper.hasValidToken();
  }

  getToken() {
    return this.authHelper.getToken();
  }

  setToken(token) {
    this.authHelper.setToken(token);
  }
}

module.exports = AuthService;
