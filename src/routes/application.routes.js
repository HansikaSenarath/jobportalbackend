const express = require('express');
const applicationController = require('../controllers/application.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { upload } = require('../middlewares/upload.middleware');

const router = express.Router();

router.use(authenticate);

// Job Seeker routes
router.post('/', authorize(['JOB_SEEKER']), upload.single('resume'), applicationController.applyForJob);
router.get('/my-applications', authorize(['JOB_SEEKER']), applicationController.getMyApplications);
router.delete('/:id', authorize(['JOB_SEEKER']), applicationController.withdrawApplication);

// Employer routes
router.get('/job/:jobId', authorize(['EMPLOYER', 'ADMIN']), applicationController.getJobApplications);
router.put('/:id/status', authorize(['EMPLOYER', 'ADMIN']), applicationController.updateApplicationStatus);

module.exports = router;
