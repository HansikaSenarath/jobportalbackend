const express = require('express');
const { API_ROUTES } = require('../common');
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { upload } = require('../middlewares/upload.middleware');

const router = express.Router();

router.use(authenticate);

router.get(API_ROUTES.Users.GetProfile, userController.getProfile);
router.put(API_ROUTES.Users.UpdateProfile, userController.updateProfile);
router.post(API_ROUTES.Users.UploadResume, upload.single('resume'), userController.uploadResume);
router.post(API_ROUTES.Users.UploadImage, upload.single('image'), userController.uploadProfileImage);
router.put(API_ROUTES.Users.ChangePassword, userController.changePassword);

module.exports = router;
