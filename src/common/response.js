/**
 * Standard API Response Formatter
 * Provides consistent response format across all API endpoints
 */

const { HTTP_STATUS, HTTP_MESSAGES } = require('./constants');

class ResponseFormatter {
  /**
   * Success Response
   * @param {*} data - Response data
   * @param {string} message - Response message
   * @param {number} statusCode - HTTP status code (default: 200)
   */
  static success(data = null, message = HTTP_MESSAGES.SUCCESS, statusCode = HTTP_STATUS.OK) {
    return {
      success: true,
      statusCode,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Created Response
   * @param {*} data - Created resource data
   * @param {string} message - Response message
   */
  static created(data = null, message = HTTP_MESSAGES.CREATED_SUCCESS) {
    return this.success(data, message, HTTP_STATUS.CREATED);
  }

  /**
   * Error Response
   * @param {string} message - Error message
   * @param {number} statusCode - HTTP status code
   * @param {*} errors - Additional error details
   */
  static error(message = HTTP_MESSAGES.INTERNAL_ERROR, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, errors = null) {
    return {
      success: false,
      statusCode,
      message,
      errors,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Paginated Response
   * @param {*} data - Array of items
   * @param {number} total - Total items count
   * @param {number} page - Current page
   * @param {number} limit - Items per page
   * @param {string} message - Response message
   */
  static paginated(data = [], total = 0, page = 1, limit = 10, message = HTTP_MESSAGES.SUCCESS) {
    const totalPages = Math.ceil(total / limit);
    return {
      success: true,
      statusCode: HTTP_STATUS.OK,
      message,
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Validation Error Response
   * @param {array} errors - Array of validation errors
   */
  static validationError(errors = []) {
    return {
      success: false,
      statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
      message: "Validation Error",
      errors,
      timestamp: new Date().toISOString(),
    };
  }
}

module.exports = ResponseFormatter;
