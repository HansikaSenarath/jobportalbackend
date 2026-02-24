const adminService = require('../services/admin.service');

class AdminController {
    async getDashboardStats(req, res, next) {
        try {
            const stats = await adminService.getDashboardStats();
            res.status(200).json({
                success: true,
                data: stats
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllUsers(req, res, next) {
        try {
            const { page = 1, limit = 10, role, search } = req.query;
            const result = await adminService.getAllUsers({ page, limit, role, search });
            res.status(200).json({
                success: true,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async updateUserStatus(req, res, next) {
        try {
            const { isActive } = req.body;
            const user = await adminService.updateUserStatus(req.params.id, isActive);
            res.status(200).json({
                success: true,
                message: 'User status updated successfully',
                data: user
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteUser(req, res, next) {
        try {
            await adminService.deleteUser(req.params.id);
            res.status(200).json({
                success: true,
                message: 'User deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllJobs(req, res, next) {
        try {
            const { page = 1, limit = 10 } = req.query;
            const result = await adminService.getAllJobs({ page, limit });
            res.status(200).json({
                success: true,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteJob(req, res, next) {
        try {
            await adminService.deleteJob(req.params.id);
            res.status(200).json({
                success: true,
                message: 'Job deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AdminController();
