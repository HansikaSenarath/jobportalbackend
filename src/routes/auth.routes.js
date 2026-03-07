const express = require('express');
const { API_ROUTES } = require('../common');
const authController = require('../controllers/auth.controller');
const { validateRegister, validateLogin } = require('../validators/auth.validator');
const { authenticate } = require('../middlewares/auth.middleware');

const router = express.Router();

// Auth routes using centralized configuration
router.post(API_ROUTES.Auth.Register, validateRegister, authController.register);
router.post(API_ROUTES.Auth.Login, validateLogin, authController.login);
router.post(API_ROUTES.Auth.RefreshToken, authController.refreshToken);
router.post(API_ROUTES.Auth.Logout, authenticate, authController.logout);
router.get(API_ROUTES.Auth.GetCurrentUser, authenticate, authController.getCurrentUser);

module.exports = router;
