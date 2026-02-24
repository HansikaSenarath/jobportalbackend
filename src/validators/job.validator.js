const { body } = require('express-validator');

const validateJob = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('Job title is required')
        .isLength({ min: 3, max: 200 })
        .withMessage('Job title must be between 3 and 200 characters'),
    body('description')
        .trim()
        .notEmpty()
        .withMessage('Job description is required')
        .isLength({ min: 50 })
        .withMessage('Job description must be at least 50 characters'),
    body('requirements')
        .isArray({ min: 1 })
        .withMessage('At least one requirement is needed'),
    body('responsibilities')
        .isArray({ min: 1 })
        .withMessage('At least one responsibility is needed'),
    body('jobType')
        .isIn(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP', 'REMOTE'])
        .withMessage('Invalid job type'),
    body('location')
        .trim()
        .notEmpty()
        .withMessage('Location is required'),
    body('companyName')
        .trim()
        .notEmpty()
        .withMessage('Company name is required'),
    body('salary')
        .optional()
        .trim(),
    body('experience')
        .optional()
        .trim(),
    body('companyLogo')
        .optional()
        .trim(),
    body('companyWebsite')
        .optional()
        .isURL()
        .withMessage('Please provide a valid URL')
];

module.exports = { validateJob };
