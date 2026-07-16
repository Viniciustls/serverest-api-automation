const supertest = require('supertest');
const config = require('../../config');

class BaseClient {
  constructor() {
    this.baseUrl = config.api.baseUrl;
    this.timeout = config.api.timeout;
    this.request = supertest(this.baseUrl);
  }

  async get(endpoint, options = {}) {
    try {
      const response = await this.request
        .get(endpoint)
        .set(options.headers || {})
        .query(options.query || {})
        .timeout(this.timeout);

      return this._formatResponse(response);
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async post(endpoint, data, options = {}) {
    try {
      const response = await this.request
        .post(endpoint)
        .set(options.headers || {})
        .send(data)
        .timeout(this.timeout);

      return this._formatResponse(response);
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async put(endpoint, data, options = {}) {
    try {
      const response = await this.request
        .put(endpoint)
        .set(options.headers || {})
        .send(data)
        .timeout(this.timeout);

      return this._formatResponse(response);
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async delete(endpoint, options = {}) {
    try {
      const response = await this.request
        .delete(endpoint)
        .set(options.headers || {})
        .timeout(this.timeout);

      return this._formatResponse(response);
    } catch (error) {
      throw this._handleError(error);
    }
  }

  _formatResponse(response) {
    return {
      status: response.status,
      body: response.body,
      headers: response.headers,
      text: response.text,
    };
  }

  _handleError(error) {
    if (error.timeout) {
      return new Error(`Request timeout after ${this.timeout}ms`);
    }
    if (error.response) {
      return new Error(
        `HTTP ${error.response.status}: ${JSON.stringify(error.response.body)}`
      );
    }
    return error;
  }
}

module.exports = BaseClient;
