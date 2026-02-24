const userService = require('../services/user.service');

class UserController {
    async getProfile(req, res, next) {
        try {
            const profile = await userService.getProfile(req.user.id);
            res.status(200).json({
                success: true,
                data: profile
            });
        } catch (error) {
            next(error);
        }
    }

    async updateProfile(req, res, next) {
        try {
            const profile = await userService.updateProfile(req.user.id, req.body);
            res.status(200).json({
                success: true,
                message: 'Profile updated successfully',
                data: profile
            });
        } catch (error) {
            next(error);
        }
    }

    async uploadResume(req, res, next) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: 'No file uploaded'
                });
            }

            const profile = await userService.uploadResume(req.user.id, req.file.path);
            res.status(200).json({
                success: true,
                message: 'Resume uploaded successfully',
                data: profile
            });
        } catch (error) {
            next(error);
        }
    }

    async uploadProfileImage(req, res, next) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: 'No file uploaded'
                });
            }

            const profile = await userService.uploadProfileImage(req.user.id, req.file.path);
            res.status(200).json({
                success: true,
                message: 'Profile image uploaded successfully',
                data: profile
            });
        } catch (error) {
            next(error);
        }
    }

    async changePassword(req, res, next) {
        try {
            const { currentPassword, newPassword } = req.body;
            await userService.changePassword(req.user.id, currentPassword, newPassword);
            res.status(200).json({
                success: true,
                message: 'Password changed successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController();
