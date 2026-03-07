const { body } = require('express-validator');

const validateRegister = [
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    body('role')
        .isIn(['ADMIN', 'EMPLOYER', 'JOB_SEEKER', 'admin', 'employer', 'job_seeker'])
        .withMessage('Invalid role'),
    body('fullName')
        .trim()
        .notEmpty()
        .withMessage('Full name is required')
        .custom((value) => {
            const parts = value.trim().split(/\s+/);
            if (parts.length < 1) {
                throw new Error('Full name must contain at least one name');
            }
            return true;
        }),
    body('phone')
        .optional()
        .isMobilePhone()
        .withMessage('Please provide a valid phone number')
];

const validateLogin = [
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email'),
    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

module.exports = { validateRegister, validateLogin };
