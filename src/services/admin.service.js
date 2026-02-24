const { PrismaClient } = require('@prisma/client');
const { AppError } = require('../utils/errors');

const prisma = new PrismaClient();

class AdminService {
    async getDashboardStats() {
        const [
            totalUsers,
            totalJobs,
            totalApplications,
            activeJobs,
            usersByRole,
            recentApplications
        ] = await Promise.all([
            prisma.user.count(),
            prisma.job.count(),
            prisma.application.count(),
            prisma.job.count({ where: { isActive: true } }),
            prisma.user.groupBy({
                by: ['role'],
                _count: true
            }),
            prisma.application.count({
                where: {
                    createdAt: {
                        gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                    }
                }
            })
        ]);

        return {
            totalUsers,
            totalJobs,
            totalApplications,
            activeJobs,
            usersByRole,
            recentApplications
        };
    }

    async getAllUsers(filters) {
        const { page = 1, limit = 10, role, search } = filters;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const where = {
            ...(role && { role }),
            ...(search && {
                OR: [
                    { firstName: { contains: search, mode: 'insensitive' } },
                    { lastName: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } }
                ]
            })
        };

        const [users, total] = await Promise.all([
            prisma.user.findMany({
                where,
                skip,
                take: parseInt(limit),
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    email: true,
                    role: true,
                    firstName: true,
                    lastName: true,
                    phone: true,
                    isActive: true,
                    isVerified: true,
                    createdAt: true
                }
            }),
            prisma.user.count({ where })
        ]);

        return {
            users,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(total / parseInt(limit))
            }
        };
    }

    async updateUserStatus(userId, isActive) {
        const user = await prisma.user.update({
            where: { id: userId },
            data: { isActive },
            select: {
                id: true,
                email: true,
                role: true,
                firstName: true,
                lastName: true,
                isActive: true
            }
        });

        return user;
    }

    async deleteUser(userId) {
        await prisma.user.delete({ where: { id: userId } });
        return true;
    }

    async getAllJobs(filters) {
        const { page = 1, limit = 10 } = filters;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const [jobs, total] = await Promise.all([
            prisma.job.findMany({
                skip,
                take: parseInt(limit),
                orderBy: { createdAt: 'desc' },
                include: {
                    employer: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            email: true
                        }
                    },
                    _count: {
                        select: { applications: true }
                    }
                }
            }),
            prisma.job.count()
        ]);

        return {
            jobs,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(total / parseInt(limit))
            }
        };
    }

    async deleteJob(jobId) {
        await prisma.job.delete({ where: { id: jobId } });
        return true;
    }
}

module.exports = new AdminService();
