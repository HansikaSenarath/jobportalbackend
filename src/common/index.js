/**
 * Common Module Exports
 * Centralized export for all common utilities and configurations
 */

const { API_ROUTES, buildRoute, getFullUrl } = require('./routes');
const { HTTP_STATUS, HTTP_MESSAGES, USER_ROLES, JOB_TYPES, APPLICATION_STATUS, PAGINATION } = require('./constants');
const ResponseFormatter = require('./response');

module.exports = {
  // Routes
  API_ROUTES,
  buildRoute,
  getFullUrl,

  // Constants
  HTTP_STATUS,
  HTTP_MESSAGES,
  USER_ROLES,
  JOB_TYPES,
  APPLICATION_STATUS,
  PAGINATION,

  // Response Formatter
  ResponseFormatter,
};
