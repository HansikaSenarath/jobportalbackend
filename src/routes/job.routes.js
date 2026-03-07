const express = require('express');
const { API_ROUTES } = require('../common');
const jobController = require('../controllers/job.controller');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { validateJob } = require('../validators/job.validator');

const router = express.Router();

// Public routes
router.get(API_ROUTES.Jobs.GetAll, jobController.getAllJobs);
router.get(API_ROUTES.Jobs.GetById, jobController.getJobById);

// Protected routes - Employer only
router.use(authenticate);
router.post(API_ROUTES.Jobs.Create, authorize(['EMPLOYER', 'ADMIN']), validateJob, jobController.createJob);
router.put(API_ROUTES.Jobs.Update, authorize(['EMPLOYER', 'ADMIN']), validateJob, jobController.updateJob);
router.delete(API_ROUTES.Jobs.Delete, authorize(['EMPLOYER', 'ADMIN']), jobController.deleteJob);
router.get(API_ROUTES.Jobs.GetEmployerJobs, authorize(['EMPLOYER', 'ADMIN']), jobController.getEmployerJobs);

module.exports = router;
