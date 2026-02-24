const express = require('express');
const jobController = require('../controllers/job.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { validateJob } = require('../validators/job.validator');

const router = express.Router();

// Public routes
router.get('/', jobController.getAllJobs);
router.get('/:id', jobController.getJobById);

// Protected routes - Employer only
router.use(authenticate);
router.post('/', authorize(['EMPLOYER', 'ADMIN']), validateJob, jobController.createJob);
router.put('/:id', authorize(['EMPLOYER', 'ADMIN']), validateJob, jobController.updateJob);
router.delete('/:id', authorize(['EMPLOYER', 'ADMIN']), jobController.deleteJob);
router.get('/employer/my-jobs', authorize(['EMPLOYER', 'ADMIN']), jobController.getEmployerJobs);

module.exports = router;
