const express = require('express');
const { API_ROUTES } = require('../common');
const applicationController = require('../controllers/application.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { upload } = require('../middlewares/upload.middleware');

const router = express.Router();

router.use(authenticate);

// Job Seeker routes
router.post(API_ROUTES.Applications.Apply, authorize(['JOB_SEEKER']), upload.single('resume'), applicationController.applyForJob);
router.get(API_ROUTES.Applications.GetMyApplications, authorize(['JOB_SEEKER']), applicationController.getMyApplications);
router.delete(API_ROUTES.Applications.Withdraw, authorize(['JOB_SEEKER']), applicationController.withdrawApplication);

// Employer routes
router.get(API_ROUTES.Applications.GetJobApplications, authorize(['EMPLOYER', 'ADMIN']), applicationController.getJobApplications);
router.put(API_ROUTES.Applications.UpdateStatus, authorize(['EMPLOYER', 'ADMIN']), applicationController.updateApplicationStatus);

module.exports = router;
