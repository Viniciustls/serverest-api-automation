class AuthHelper {
  constructor() {
    this.token = null;
    this.tokenExpiry = null;
  }

  setToken(token) {
    this.token = token;

    // Define uma validade local para reutilização do token.
    this.tokenExpiry = Date.now() + (60 * 60 * 1000);
  }

  getToken() {
    return this.token;
  }

  hasValidToken() {
    if (!this.token) {
      return false;
    }

    if (!this.tokenExpiry || Date.now() >= this.tokenExpiry) {
      return false;
    }

    return true;
  }

  clearToken() {
    this.token = null;
    this.tokenExpiry = null;
  }

  async getAuthHeaders(additionalHeaders = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...additionalHeaders,
    };

    if (this.hasValidToken()) {
      headers.Authorization = this.token;
    }

    return headers;
  }

  parseTokenFromResponse(response) {
    if (response?.authorization) {
      this.setToken(response.authorization);

      return response.authorization;
    }

    return null;
  }
}

module.exports = AuthHelper;