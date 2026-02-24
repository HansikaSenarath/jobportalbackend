# API Usage Examples

## Authentication Flow

### 1. Register as Job Seeker
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jobseeker@example.com",
    "password": "password123",
    "role": "JOB_SEEKER",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890"
  }'
```

### 2. Register as Employer
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "employer@company.com",
    "password": "password123",
    "role": "EMPLOYER",
    "firstName": "Jane",
    "lastName": "Smith",
    "phone": "+1234567891"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "employer@company.com",
    "password": "password123"
  }'
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "employer@company.com",
      "role": "EMPLOYER",
      "firstName": "Jane",
      "lastName": "Smith"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

## Job Management (Employer)

### 1. Create a Job
```bash
curl -X POST http://localhost:5000/api/v1/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "title": "Senior Full Stack Developer",
    "description": "We are looking for an experienced developer...",
    "requirements": [
      "5+ years of experience",
      "Strong JavaScript skills",
      "Experience with React and Node.js"
    ],
    "responsibilities": [
      "Develop new features",
      "Code review",
      "Mentor junior developers"
    ],
    "jobType": "FULL_TIME",
    "location": "San Francisco, CA",
    "salary": "$120,000 - $150,000",
    "experience": "5+ years",
    "companyName": "Tech Innovations Inc.",
    "companyWebsite": "https://techinnovations.com"
  }'
```

### 2. Get My Jobs
```bash
curl -X GET "http://localhost:5000/api/v1/jobs/employer/my-jobs?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 3. Update a Job
```bash
curl -X PUT http://localhost:5000/api/v1/jobs/JOB_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "title": "Senior Full Stack Developer (Updated)",
    "salary": "$130,000 - $160,000"
  }'
```

## Job Search (Public)

### 1. Get All Jobs
```bash
curl -X GET "http://localhost:5000/api/v1/jobs?page=1&limit=10"
```

### 2. Search Jobs
```bash
curl -X GET "http://localhost:5000/api/v1/jobs?search=developer&jobType=FULL_TIME&location=Remote"
```

### 3. Get Job Details
```bash
curl -X GET http://localhost:5000/api/v1/jobs/JOB_ID
```

## Job Applications (Job Seeker)

### 1. Apply for a Job
```bash
curl -X POST http://localhost:5000/api/v1/applications \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "jobId=JOB_ID" \
  -F "coverLetter=I am very interested in this position..." \
  -F "resume=@/path/to/resume.pdf"
```

### 2. Get My Applications
```bash
curl -X GET "http://localhost:5000/api/v1/applications/my-applications?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 3. Withdraw Application
```bash
curl -X DELETE http://localhost:5000/api/v1/applications/APPLICATION_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Application Management (Employer)

### 1. Get Applications for a Job
```bash
curl -X GET "http://localhost:5000/api/v1/applications/job/JOB_ID?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 2. Update Application Status
```bash
curl -X PUT http://localhost:5000/api/v1/applications/APPLICATION_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "status": "SHORTLISTED"
  }'
```

Available statuses: `PENDING`, `REVIEWED`, `SHORTLISTED`, `REJECTED`, `ACCEPTED`

## Profile Management

### 1. Get My Profile
```bash
curl -X GET http://localhost:5000/api/v1/users/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 2. Update Profile
```bash
curl -X PUT http://localhost:5000/api/v1/users/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "bio": "Experienced full stack developer with passion for clean code",
    "skills": ["JavaScript", "React", "Node.js", "PostgreSQL", "Docker"],
    "experience": 5,
    "education": "Bachelor of Computer Science",
    "location": "New York, NY",
    "linkedin": "https://linkedin.com/in/johndoe",
    "github": "https://github.com/johndoe"
  }'
```

### 3. Upload Resume
```bash
curl -X POST http://localhost:5000/api/v1/users/profile/resume \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "resume=@/path/to/resume.pdf"
```

### 4. Upload Profile Image
```bash
curl -X POST http://localhost:5000/api/v1/users/profile/image \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "image=@/path/to/photo.jpg"
```

### 5. Change Password
```bash
curl -X PUT http://localhost:5000/api/v1/users/change-password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "currentPassword": "oldpassword123",
    "newPassword": "newpassword123"
  }'
```

## Admin Endpoints

### 1. Get Dashboard Statistics
```bash
curl -X GET http://localhost:5000/api/v1/admin/dashboard \
  -H "Authorization: Bearer ADMIN_ACCESS_TOKEN"
```

### 2. Get All Users
```bash
curl -X GET "http://localhost:5000/api/v1/admin/users?page=1&limit=10&role=JOB_SEEKER" \
  -H "Authorization: Bearer ADMIN_ACCESS_TOKEN"
```

### 3. Update User Status
```bash
curl -X PUT http://localhost:5000/api/v1/admin/users/USER_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_ACCESS_TOKEN" \
  -d '{
    "isActive": false
  }'
```

### 4. Delete User
```bash
curl -X DELETE http://localhost:5000/api/v1/admin/users/USER_ID \
  -H "Authorization: Bearer ADMIN_ACCESS_TOKEN"
```

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "error": "Server Error"
}
```
