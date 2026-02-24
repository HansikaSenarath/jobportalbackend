const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const { AppError } = require('../utils/errors');

const prisma = new PrismaClient();

class UserService {
    async getProfile(userId) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                role: true,
                firstName: true,
                lastName: true,
                phone: true,
                isActive: true,
                isVerified: true,
                createdAt: true,
                profile: true
            }
        });

        if (!user) {
            throw new AppError('User not found', 404);
        }

        return user;
    }

    async updateProfile(userId, data) {
        const { bio, skills, experience, education, location, website, linkedin, github } = data;

        const profile = await prisma.profile.update({
            where: { userId },
            data: {
                bio,
                skills,
                experience: experience ? parseInt(experience) : undefined,
                education,
                location,
                website,
                linkedin,
                github
            }
        });

        return profile;
    }

    async uploadResume(userId, filePath) {
        const profile = await prisma.profile.update({
            where: { userId },
            data: { resumeUrl: filePath }
        });

        return profile;
    }

    async uploadProfileImage(userId, filePath) {
        const profile = await prisma.profile.update({
            where: { userId },
            data: { profileImage: filePath }
        });

        return profile;
    }

    async changePassword(userId, currentPassword, newPassword) {
        const user = await prisma.user.findUnique({ where: { id: userId } });

        if (!user) {
            throw new AppError('User not found', 404);
        }

        const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
        if (!isPasswordValid) {
            throw new AppError('Current password is incorrect', 400);
        }

        const hashedPassword = await bcrypt.hash(newPassword, 12);

        await prisma.user.update({
            where: { id: userId },
            data: { password: hashedPassword }
        });

        return true;
    }
}

module.exports = new UserService();
