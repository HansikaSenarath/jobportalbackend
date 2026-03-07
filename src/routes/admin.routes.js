const express = require('express');
const { API_ROUTES } = require('../common');
const adminController = require('../controllers/admin.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(authenticate, authorize(['ADMIN']));

router.get(API_ROUTES.Admin.GetDashboard, adminController.getDashboardStats);
router.get(API_ROUTES.Admin.GetAllUsers, adminController.getAllUsers);
router.put(API_ROUTES.Admin.UpdateUserStatus, adminController.updateUserStatus);
router.delete(API_ROUTES.Admin.DeleteUser, adminController.deleteUser);
router.get(API_ROUTES.Admin.GetAllJobs, adminController.getAllJobs);
router.delete(API_ROUTES.Admin.DeleteJob, adminController.deleteJob);

module.exports = router;
