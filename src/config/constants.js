const ENDPOINTS = {
  AUTH: {
    LOGIN: '/login',
  },
  USERS: {
    GET_ALL: '/usuarios',
    CREATE: '/usuarios',
    GET_BY_ID: '/usuarios/:id',
    UPDATE: '/usuarios/:id',
    DELETE: '/usuarios/:id',
  },
};

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
};

const VALIDATION_RULES = {
  USER: {
    NOME_MIN_LENGTH: 3,
    NOME_MAX_LENGTH: 100,
    PASSWORD_MIN_LENGTH: 6,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
};

const RATE_LIMITING = {
  MAX_REQUESTS_PER_MINUTE: 100,
  REQUEST_INTERVAL_MS: 600, // 100 requests per minute
};

module.exports = {
  ENDPOINTS,
  HTTP_STATUS,
  VALIDATION_RULES,
  RATE_LIMITING,
};