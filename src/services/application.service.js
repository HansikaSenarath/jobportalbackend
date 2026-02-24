const { PrismaClient } = require('@prisma/client');
const { AppError } = require('../utils/errors');

const prisma = new PrismaClient();

class ApplicationService {
    async applyForJob(data) {
        const { jobId, applicantId, coverLetter, resumeUrl } = data;

        const job = await prisma.job.findUnique({ where: { id: jobId } });
        if (!job) {
            throw new AppError('Job not found', 404);
        }

        if (!job.isActive) {
            throw new AppError('This job is no longer accepting applications', 400);
        }

        const existingApplication = await prisma.application.findUnique({
            where: {
                jobId_applicantId: {
                    jobId,
                    applicantId
                }
            }
        });

        if (existingApplication) {
            throw new AppError('You have already applied for this job', 400);
        }

        const application = await prisma.application.create({
            data: {
                jobId,
                applicantId,
                coverLetter,
                resumeUrl
            },
            include: {
                job: {
                    select: {
                        id: true,
                        title: true,
                        companyName: true
                    }
                }
            }
        });

        return application;
    }

    async getMyApplications(applicantId, filters) {
        const { page = 1, limit = 10, status } = filters;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const where = {
            applicantId,
            ...(status && { status })
        };

        const [applications, total] = await Promise.all([
            prisma.application.findMany({
                where,
                skip,
                take: parseInt(limit),
                orderBy: { createdAt: 'desc' },
                include: {
                    job: {
                        select: {
                            id: true,
                            title: true,
                            companyName: true,
                            location: true,
                            jobType: true,
                            salary: true
                        }
                    }
                }
            }),
            prisma.application.count({ where })
        ]);

        return {
            applications,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(total / parseInt(limit))
            }
        };
    }

    async getJobApplications(jobId, employerId, filters) {
        const job = await prisma.job.findUnique({ where: { id: jobId } });

        if (!job) {
            throw new AppError('Job not found', 404);
        }

        if (job.employerId !== employerId) {
            throw new AppError('Unauthorized to view these applications', 403);
        }

        const { page = 1, limit = 10, status } = filters;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const where = {
            jobId,
            ...(status && { status })
        };

        const [applications, total] = await Promise.all([
            prisma.application.findMany({
                where,
                skip,
                take: parseInt(limit),
                orderBy: { createdAt: 'desc' },
                include: {
                    applicant: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            email: true,
                            phone: true,
                            profile: true
                        }
                    }
                }
            }),
            prisma.application.count({ where })
        ]);

        return {
            applications,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(total / parseInt(limit))
            }
        };
    }

    async updateApplicationStatus(applicationId, employerId, status) {
        const application = await prisma.application.findUnique({
            where: { id: applicationId },
            include: { job: true }
        });

        if (!application) {
            throw new AppError('Application not found', 404);
        }

        if (application.job.employerId !== employerId) {
            throw new AppError('Unauthorized to update this application', 403);
        }

        const updatedApplication = await prisma.application.update({
            where: { id: applicationId },
            data: { status },
            include: {
                applicant: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true
                    }
                },
                job: {
                    select: {
                        id: true,
                        title: true,
                        companyName: true
                    }
                }
            }
        });

        return updatedApplication;
    }

    async withdrawApplication(applicationId, applicantId) {
        const application = await prisma.application.findUnique({
            where: { id: applicationId }
        });

        if (!application) {
            throw new AppError('Application not found', 404);
        }

        if (application.applicantId !== applicantId) {
            throw new AppError('Unauthorized to withdraw this application', 403);
        }

        await prisma.application.delete({ where: { id: applicationId } });

        return true;
    }
}

module.exports = new ApplicationService();
