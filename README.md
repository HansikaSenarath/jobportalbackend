# Job Portal Backend API

A professional, production-ready backend for a Job Portal with role-based authentication built with Express.js, Prisma, and PostgreSQL.

## 🚀 Features

- **Role-Based Authentication** (Admin, Employer, Job Seeker)
- **JWT Authentication** with access and refresh tokens
- **User Management** with profile customization
- **Job Posting** (Employers can create, update, delete jobs)
- **Job Applications** (Job Seekers can apply for jobs)
- **Resume Upload** functionality
- **Admin Dashboard** with statistics
- **Advanced Search & Filtering**
- **Pagination** on all list endpoints
- **Security Best Practices** (Helmet, Rate Limiting, CORS)
- **File Upload** with validation
- **Error Handling** with custom error classes

## 🏗️ Architecture

```
src/
├── controllers/      # Request handlers
├── services/         # Business logic
├── routes/           # API routes
├── middlewares/      # Custom middleware (auth, upload, error handling)
├── validators/       # Request validation
├── utils/            # Utility functions
├── app.js            # Express app configuration
└── server.js         # Server entry point

prisma/
├── schema.prisma     # Database schema
└── seed.js           # Database seeding
```

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd job-portal-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
NODE_ENV=development
PORT=5000
DATABASE_URL="postgresql://username:password@localhost:5432/job_portal?schema=public"
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_REFRESH_EXPIRES_IN=30d
```

4. **Set up the database**
```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed the database (optional)
npm run prisma:seed
```

5. **Start the server**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "role": "JOB_SEEKER",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

### Job Endpoints

#### Get All Jobs (Public)
```http
GET /jobs?page=1&limit=10&search=developer&jobType=FULL_TIME&location=Remote
```

#### Get Job by ID (Public)
```http
GET /jobs/:id
```

#### Create Job (Employer/Admin only)
```http
POST /jobs
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Senior Developer",
  "description": "Job description...",
  "requirements": ["5+ years experience", "Node.js"],
  "responsibilities": ["Develop features", "Code review"],
  "jobType": "FULL_TIME",
  "location": "San Francisco",
  "salary": "$120k-$150k",
  "experience": "5+ years",
  "companyName": "Tech Corp"
}
```

#### Update Job (Employer/Admin only)
```http
PUT /jobs/:id
Authorization: Bearer <token>
```

#### Delete Job (Employer/Admin only)
```http
DELETE /jobs/:id
Authorization: Bearer <token>
```

### Application Endpoints

#### Apply for Job (Job Seeker only)
```http
POST /applications
Authorization: Bearer <token>
Content-Type: multipart/form-data

jobId: <job-id>
coverLetter: "I am interested..."
resume: <file>
```

#### Get My Applications (Job Seeker only)
```http
GET /applications/my-applications?page=1&limit=10&status=PENDING
Authorization: Bearer <token>
```

#### Get Job Applications (Employer/Admin only)
```http
GET /applications/job/:jobId?page=1&limit=10
Authorization: Bearer <token>
```

#### Update Application Status (Employer/Admin only)
```http
PUT /applications/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "SHORTLISTED"
}
```

### User Profile Endpoints

#### Get Profile
```http
GET /users/profile
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "bio": "Experienced developer...",
  "skills": ["JavaScript", "React", "Node.js"],
  "experience": 5,
  "education": "BS Computer Science",
  "location": "New York"
}
```

#### Upload Resume
```http
POST /users/profile/resume
Authorization: Bearer <token>
Content-Type: multipart/form-data

resume: <file>
```

### Admin Endpoints

#### Get Dashboard Stats
```http
GET /admin/dashboard
Authorization: Bearer <token>
```

#### Get All Users
```http
GET /admin/users?page=1&limit=10&role=JOB_SEEKER
Authorization: Bearer <token>
```

#### Update User Status
```http
PUT /admin/users/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "isActive": false
}
```

## 🔐 Roles & Permissions

### ADMIN
- Full access to all endpoints
- Manage users
- Manage all jobs
- View all applications
- Dashboard statistics

### EMPLOYER
- Create, update, delete own jobs
- View applications for own jobs
- Update application status
- Manage own profile

### JOB_SEEKER
- Browse and search jobs
- Apply for jobs
- View own applications
- Manage own profile
- Upload resume

## 🗄️ Database Schema

### User
- id, email, password, role, firstName, lastName, phone
- isActive, isVerified, createdAt, updatedAt

### Profile
- id, userId, bio, skills, experience, education
- resumeUrl, profileImage, location, website, linkedin, github

### Job
- id, title, description, requirements, responsibilities
- jobType, location, salary, experience
- companyName, companyLogo, companyWebsite
- isActive, views, employerId

### Application
- id, jobId, applicantId, coverLetter, resumeUrl
- status (PENDING, REVIEWED, SHORTLISTED, REJECTED, ACCEPTED)

## 🧪 Testing

Seed data credentials:
- **Admin**: admin@jobportal.com / admin123
- **Employer**: employer@company.com / employer123
- **Job Seeker**: seeker@example.com / seeker123

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- HTTP security headers (Helmet)
- Rate limiting
- CORS configuration
- Input validation
- File upload restrictions
- SQL injection prevention (Prisma)

## 📦 Dependencies

- **express**: Web framework
- **prisma**: ORM for PostgreSQL
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **express-validator**: Request validation
- **multer**: File upload handling
- **helmet**: Security headers
- **cors**: CORS middleware
- **express-rate-limit**: Rate limiting
- **morgan**: HTTP request logger
- **compression**: Response compression

## 🚀 Deployment

1. Set `NODE_ENV=production` in environment variables
2. Update `DATABASE_URL` with production database
3. Set strong `JWT_SECRET` values
4. Configure `CORS_ORIGIN` for your frontend
5. Set up file storage (local or cloud)
6. Enable SSL/HTTPS
7. Set up process manager (PM2)

## 📝 License

ISC

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
