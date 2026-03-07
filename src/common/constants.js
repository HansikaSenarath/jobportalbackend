/**
 * HTTP Status Codes and Constants
 * Centralized HTTP status codes and messages used across the application
 */

const HTTP_STATUS = {
  // Success Responses
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,

  // Client Errors
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,

  // Server Errors
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
};

const HTTP_MESSAGES = {
  // Success Messages
  SUCCESS: "Request completed successfully",
  CREATED_SUCCESS: "Resource created successfully",
  UPDATED_SUCCESS: "Resource updated successfully",
  DELETED_SUCCESS: "Resource deleted successfully",

  // Auth Messages
  LOGIN_SUCCESS: "Login successful",
  LOGOUT_SUCCESS: "Logout successful",
  REGISTRATION_SUCCESS: "User registered successfully",
  PASSWORD_CHANGED: "Password changed successfully",

  // Error Messages
  BAD_REQUEST: "Bad request. Please check your input.",
  UNAUTHORIZED: "Unauthorized. Please login.",
  FORBIDDEN: "Forbidden. You don't have permission to access this resource.",
  NOT_FOUND: "Resource not found.",
  CONFLICT: "Conflict. Resource already exists.",
  INVALID_CREDENTIALS: "Invalid email or password.",
  EMAIL_EXISTS: "Email already registered.",
  USER_NOT_FOUND: "User not found.",
  JOB_NOT_FOUND: "Job not found.",
  APPLICATION_NOT_FOUND: "Application not found.",
  INTERNAL_ERROR: "Internal server error. Please try again later.",
};

const USER_ROLES = {
  ADMIN: "ADMIN",
  EMPLOYER: "EMPLOYER",
  JOB_SEEKER: "JOB_SEEKER",
};

const JOB_TYPES = {
  FULL_TIME: "FULL_TIME",
  PART_TIME: "PART_TIME",
  CONTRACT: "CONTRACT",
  INTERNSHIP: "INTERNSHIP",
  REMOTE: "REMOTE",
};

const APPLICATION_STATUS = {
  PENDING: "PENDING",
  REVIEWED: "REVIEWED",
  SHORTLISTED: "SHORTLISTED",
  REJECTED: "REJECTED",
  ACCEPTED: "ACCEPTED",
};

const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

module.exports = {
  HTTP_STATUS,
  HTTP_MESSAGES,
  USER_ROLES,
  JOB_TYPES,
  APPLICATION_STATUS,
  PAGINATION,
};
