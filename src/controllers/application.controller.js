const applicationService = require('../services/application.service');

class ApplicationController {
    async applyForJob(req, res, next) {
        try {
            const { jobId, coverLetter } = req.body;
            const resumeUrl = req.file ? req.file.path : null;

            const application = await applicationService.applyForJob({
                jobId,
                applicantId: req.user.id,
                coverLetter,
                resumeUrl
            });

            res.status(201).json({
                success: true,
                message: 'Application submitted successfully',
                data: application
            });
        } catch (error) {
            next(error);
        }
    }

    async getMyApplications(req, res, next) {
        try {
            const { page = 1, limit = 10, status } = req.query;
            const result = await applicationService.getMyApplications(req.user.id, { page, limit, status });
            res.status(200).json({
                success: true,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async getJobApplications(req, res, next) {
        try {
            const { page = 1, limit = 10, status } = req.query;
            const result = await applicationService.getJobApplications(req.params.jobId, req.user.id, { page, limit, status });
            res.status(200).json({
                success: true,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async updateApplicationStatus(req, res, next) {
        try {
            const { status } = req.body;
            const application = await applicationService.updateApplicationStatus(req.params.id, req.user.id, status);
            res.status(200).json({
                success: true,
                message: 'Application status updated successfully',
                data: application
            });
        } catch (error) {
            next(error);
        }
    }

    async withdrawApplication(req, res, next) {
        try {
            await applicationService.withdrawApplication(req.params.id, req.user.id);
            res.status(200).json({
                success: true,
                message: 'Application withdrawn successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ApplicationController();
