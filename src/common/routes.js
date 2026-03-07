/**
 * Centralized API Routes Configuration
 * This file contains all API endpoints used throughout the application
 * Usage: Import this file and reference endpoints with dot notation
 * Example: API_ROUTES.Auth.Login, API_ROUTES.Jobs.GetAll
 */

const API_ROUTES = {
  Base: "/api/v1",

  // ==================== AUTH ROUTES ====================
  Auth: {
    Base: "/auth",
    Register: "/register",
    Login: "/login",
    RefreshToken: "/refresh-token",
    Logout: "/logout",
    GetCurrentUser: "/me",
  },

  // ==================== JOBS ROUTES ====================
  Jobs: {
    Base: "/jobs",
    GetAll: "/",
    GetById: "/:id",
    Create: "/",
    Update: "/:id",
    Delete: "/:id",
    GetEmployerJobs: "/employer/my-jobs",
  },

  // ==================== USERS ROUTES ====================
  Users: {
    Base: "/users",
    GetProfile: "/profile",
    UpdateProfile: "/profile",
    UploadResume: "/profile/resume",
    UploadImage: "/profile/image",
    ChangePassword: "/change-password",
  },

  // ==================== APPLICATIONS ROUTES ====================
  Applications: {
    Base: "/applications",
    Apply: "/",
    GetMyApplications: "/my-applications",
    Withdraw: "/:id",
    GetJobApplications: "/job/:jobId",
    UpdateStatus: "/:id/status",
  },

  // ==================== ADMIN ROUTES ====================
  Admin: {
    Base: "/admin",
    GetDashboard: "/dashboard",
    GetAllUsers: "/users",
    UpdateUserStatus: "/users/:id/status",
    DeleteUser: "/users/:id",
    GetAllJobs: "/jobs",
    DeleteJob: "/jobs/:id",
  },
};

/**
 * Helper function to build full route paths
 * Usage: buildRoute(API_ROUTES.Auth.Base, API_ROUTES.Auth.Login)
 * Returns: "/api/v1/auth/login"
 */
const buildRoute = (baseRoute, subRoute) => {
  if (!subRoute || subRoute === "/") {
    return baseRoute;
  }
  return `${baseRoute}${subRoute}`;
};

/**
 * Helper function to build full URL for frontend API calls
 * Usage: getFullUrl(API_ROUTES.Jobs.GetById)
 * Returns: "http://localhost:4000/api/v1/jobs/:id"
 */
const getFullUrl = (path) => {
  const baseUrl = process.env.API_BASE_URL || "http://localhost:4000";
  return `${baseUrl}${API_ROUTES.Base}${path}`;
};

module.exports = {
  API_ROUTES,
  buildRoute,
  getFullUrl,
};
