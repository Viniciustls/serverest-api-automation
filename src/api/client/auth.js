const BaseClient = require('./base');
const AuthHelper = require('../../helpers/auth.helper');

class AuthClient extends BaseClient {
  constructor() {
    super();
    this.authHelper = new AuthHelper();
  }

  async get(endpoint, options = {}) {
    const headers = await this.authHelper.getAuthHeaders(options.headers);
    return super.get(endpoint, { ...options, headers });
  }

  async post(endpoint, data, options = {}) {
    const headers = await this.authHelper.getAuthHeaders(options.headers);
    return super.post(endpoint, data, { ...options, headers });
  }

  async put(endpoint, data, options = {}) {
    const headers = await this.authHelper.getAuthHeaders(options.headers);
    return super.put(endpoint, data, { ...options, headers });
  }

  async delete(endpoint, options = {}) {
    const headers = await this.authHelper.getAuthHeaders(options.headers);
    return super.delete(endpoint, { ...options, headers });
  }

  setAuthToken(token) {
    this.authHelper.setToken(token);
  }

  getAuthToken() {
    return this.authHelper.getToken();
  }

  hasValidToken() {
    return this.authHelper.hasValidToken();
  }
}

module.exports = AuthClient;
