const jobService = require('../services/job.service');
const { validationResult } = require('express-validator');

class JobController {
    async createJob(req, res, next) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const job = await jobService.createJob(req.user.id, req.body);
            res.status(201).json({
                success: true,
                message: 'Job created successfully',
                data: job
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllJobs(req, res, next) {
        try {
            const { page = 1, limit = 10, search, jobType, location } = req.query;
            const result = await jobService.getAllJobs({ page, limit, search, jobType, location });
            res.status(200).json({
                success: true,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async getJobById(req, res, next) {
        try {
            const job = await jobService.getJobById(req.params.id);
            res.status(200).json({
                success: true,
                data: job
            });
        } catch (error) {
            next(error);
        }
    }

    async updateJob(req, res, next) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const job = await jobService.updateJob(req.params.id, req.user.id, req.body);
            res.status(200).json({
                success: true,
                message: 'Job updated successfully',
                data: job
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteJob(req, res, next) {
        try {
            await jobService.deleteJob(req.params.id, req.user.id);
            res.status(200).json({
                success: true,
                message: 'Job deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    async getEmployerJobs(req, res, next) {
        try {
            const { page = 1, limit = 10 } = req.query;
            const result = await jobService.getEmployerJobs(req.user.id, { page, limit });
            res.status(200).json({
                success: true,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new JobController();
