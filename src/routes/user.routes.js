const express = require('express');
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { upload } = require('../middlewares/upload.middleware');

const router = express.Router();

router.use(authenticate);

router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.post('/profile/resume', upload.single('resume'), userController.uploadResume);
router.post('/profile/image', upload.single('image'), userController.uploadProfileImage);
router.put('/change-password', userController.changePassword);

module.exports = router;
