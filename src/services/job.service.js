const { PrismaClient } = require('@prisma/client');
const { AppError } = require('../utils/errors');

const prisma = new PrismaClient();

class JobService {
    async createJob(employerId, data) {
        const job = await prisma.job.create({
            data: {
                ...data,
                employerId
            },
            include: {
                employer: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true
                    }
                }
            }
        });

        return job;
    }

    async getAllJobs(filters) {
        const { page = 1, limit = 10, search, jobType, location } = filters;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const where = {
            isActive: true,
            ...(search && {
                OR: [
                    { title: { contains: search, mode: 'insensitive' } },
                    { description: { contains: search, mode: 'insensitive' } },
                    { companyName: { contains: search, mode: 'insensitive' } }
                ]
            }),
            ...(jobType && { jobType }),
            ...(location && { location: { contains: location, mode: 'insensitive' } })
        };

        const [jobs, total] = await Promise.all([
            prisma.job.findMany({
                where,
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
            prisma.job.count({ where })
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

    async getJobById(jobId) {
        const job = await prisma.job.findUnique({
            where: { id: jobId },
            include: {
                employer: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        profile: true
                    }
                },
                _count: {
                    select: { applications: true }
                }
            }
        });

        if (!job) {
            throw new AppError('Job not found', 404);
        }

        await prisma.job.update({
            where: { id: jobId },
            data: { views: { increment: 1 } }
        });

        return job;
    }

    async updateJob(jobId, employerId, data) {
        const job = await prisma.job.findUnique({ where: { id: jobId } });

        if (!job) {
            throw new AppError('Job not found', 404);
        }

        if (job.employerId !== employerId) {
            throw new AppError('Unauthorized to update this job', 403);
        }

        const updatedJob = await prisma.job.update({
            where: { id: jobId },
            data,
            include: {
                employer: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true
                    }
                }
            }
        });

        return updatedJob;
    }

    async deleteJob(jobId, employerId) {
        const job = await prisma.job.findUnique({ where: { id: jobId } });

        if (!job) {
            throw new AppError('Job not found', 404);
        }

        if (job.employerId !== employerId) {
            throw new AppError('Unauthorized to delete this job', 403);
        }

        await prisma.job.delete({ where: { id: jobId } });

        return true;
    }

    async getEmployerJobs(employerId, filters) {
        const { page = 1, limit = 10 } = filters;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const [jobs, total] = await Promise.all([
            prisma.job.findMany({
                where: { employerId },
                skip,
                take: parseInt(limit),
                orderBy: { createdAt: 'desc' },
                include: {
                    _count: {
                        select: { applications: true }
                    }
                }
            }),
            prisma.job.count({ where: { employerId } })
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
}

module.exports = new JobService();
