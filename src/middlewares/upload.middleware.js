const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { AppError } = require('../utils/errors');

// Create uploads directory if it doesn't exist
const uploadDir = process.env.UPLOAD_PATH || './uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        let folder = 'others';

        if (file.fieldname === 'resume') {
            folder = 'resumes';
        } else if (file.fieldname === 'image') {
            folder = 'images';
        }

        const dir = path.join(uploadDir, folder);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// File filter
const fileFilter = (req, file, cb) => {
    const allowedTypes = {
        resume: ['.pdf', '.doc', '.docx'],
        image: ['.jpg', '.jpeg', '.png', '.gif']
    };

    const ext = path.extname(file.originalname).toLowerCase();

    if (file.fieldname === 'resume' && allowedTypes.resume.includes(ext)) {
        cb(null, true);
    } else if (file.fieldname === 'image' && allowedTypes.image.includes(ext)) {
        cb(null, true);
    } else {
        cb(new AppError(`Invalid file type. Allowed types: ${allowedTypes[file.fieldname]?.join(', ')}`, 400), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB default
    }
});

module.exports = { upload };
