const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const { AppError } = require('../utils/errors');

const prisma = new PrismaClient();

class AuthService {
    async register(data) {
        const { email, password, role, fullName, firstName, lastName, phone } = data;

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            throw new AppError('Email already registered', 400);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Parse fullName into firstName and lastName if provided
        let first = firstName;
        let last = lastName;

        if (fullName && !firstName && !lastName) {
            const nameParts = fullName.trim().split(/\s+/);
            first = nameParts[0];
            last = nameParts.slice(1).join(' ') || nameParts[0];
        }

        // Normalize role to uppercase
        const normalizedRole = role ? role.toUpperCase() : 'JOB_SEEKER';

        // Create user with profile
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                role: normalizedRole,
                firstName: first,
                lastName: last,
                phone,
                profile: {
                    create: {}
                }
            },
            select: {
                id: true,
                email: true,
                role: true,
                firstName: true,
                lastName: true,
                phone: true,
                createdAt: true
            }
        });

        const tokens = this.generateTokens(user);

        return { user, ...tokens };
    }

    async login(data) {
        const { email, password } = data;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            throw new AppError('Invalid credentials', 401);
        }

        if (!user.isActive) {
            throw new AppError('Account is deactivated', 403);
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new AppError('Invalid credentials', 401);
        }

        const tokens = this.generateTokens(user);

        const { password: _, ...userWithoutPassword } = user;

        return { user: userWithoutPassword, ...tokens };
    }

    async refreshToken(refreshToken) {
        if (!refreshToken) {
            throw new AppError('Refresh token required', 401);
        }

        try {
            const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
            const user = await prisma.user.findUnique({ where: { id: decoded.id } });

            if (!user || !user.isActive) {
                throw new AppError('Invalid refresh token', 401);
            }

            const tokens = this.generateTokens(user);
            return tokens;
        } catch (error) {
            throw new AppError('Invalid refresh token', 401);
        }
    }

    async getUserById(userId) {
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

    generateTokens(user) {
        const accessToken = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        const refreshToken = jwt.sign(
            { id: user.id },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN }
        );

        return { accessToken, refreshToken };
    }
}

module.exports = new AuthService();
