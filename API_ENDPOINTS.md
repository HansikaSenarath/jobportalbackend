# API Endpoints Reference

Complete list of all API endpoints with their methods, descriptions, and authentication requirements.

**Base URL:** `http://localhost:4000/api/v1`

---

## 🔐 Authentication Endpoints

| Method | Endpoint              | Description           | Auth Required | Roles |
| ------ | --------------------- | --------------------- | ------------- | ----- |
| POST   | `/auth/register`      | User registration     | ❌ No         | -     |
| POST   | `/auth/login`         | User login            | ❌ No         | -     |
| POST   | `/auth/refresh-token` | Refresh access token  | ❌ No         | -     |
| POST   | `/auth/logout`        | User logout           | ✅ Yes        | All   |
| GET    | `/auth/me`            | Get current user info | ✅ Yes        | All   |

### Authentication Request/Response Examples

**Register:**

```bash
curl -X POST http://localhost:4000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "secure_password",
    "fullName": "John Doe",
    "role": "job_seeker"
  }'
```

**Login:**

```bash
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "secure_password"
  }'
```

**Response:**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "role": "JOB_SEEKER",
      "firstName": "John",
      "lastName": "Doe"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  },
  "timestamp": "2024-03-06T10:30:00.000Z"
}
```

---

## 💼 Jobs Endpoints

| Method | Endpoint                 | Description              | Auth Required | Roles           |
| ------ | ------------------------ | ------------------------ | ------------- | --------------- |
| GET    | `/jobs`                  | Get all jobs (paginated) | ❌ No         | -               |
| GET    | `/jobs/:id`              | Get job by ID            | ❌ No         | -               |
| POST   | `/jobs`                  | Create new job           | ✅ Yes        | EMPLOYER, ADMIN |
| PUT    | `/jobs/:id`              | Update job               | ✅ Yes        | EMPLOYER, ADMIN |
| DELETE | `/jobs/:id`              | Delete job               | ✅ Yes        | EMPLOYER, ADMIN |
| GET    | `/jobs/employer/my-jobs` | Get employer's jobs      | ✅ Yes        | EMPLOYER, ADMIN |

### Jobs Request/Response Examples

**Get All Jobs:**

```bash
curl http://localhost:4000/api/v1/jobs?page=1&limit=10
```

**Create Job:**

```bash
curl -X POST http://localhost:4000/api/v1/jobs \
  -H "Authorization: Bearer {accessToken}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior Developer",
    "description": "We are looking for...",
    "jobType": "FULL_TIME",
    "location": "New York, NY",
    "salary": "$100,000 - $150,000",
    "requirements": ["React", "Node.js", "MongoDB"],
    "responsibilities": ["Lead development", "Code review"]
  }'
```

---

## 👤 Users Endpoints

| Method | Endpoint                 | Description          | Auth Required | Roles |
| ------ | ------------------------ | -------------------- | ------------- | ----- |
| GET    | `/users/profile`         | Get user profile     | ✅ Yes        | All   |
| PUT    | `/users/profile`         | Update user profile  | ✅ Yes        | All   |
| POST   | `/users/profile/resume`  | Upload resume        | ✅ Yes        | All   |
| POST   | `/users/profile/image`   | Upload profile image | ✅ Yes        | All   |
| PUT    | `/users/change-password` | Change password      | ✅ Yes        | All   |

### Users Request/Response Examples

**Get Profile:**

```bash
curl http://localhost:4000/api/v1/users/profile \
  -H "Authorization: Bearer {accessToken}"
```

**Update Profile:**

```bash
curl -X PUT http://localhost:4000/api/v1/users/profile \
  -H "Authorization: Bearer {accessToken}" \
  -H "Content-Type: application/json" \
  -d '{
    "bio": "Experienced full-stack developer",
    "skills": ["JavaScript", "React", "Node.js"],
    "experience": 5,
    "location": "San Francisco, CA"
  }'
```

**Upload Resume:**

```bash
curl -X POST http://localhost:4000/api/v1/users/profile/resume \
  -H "Authorization: Bearer {accessToken}" \
  -F "resume=@resume.pdf"
```

---

## 📋 Applications Endpoints

| Method | Endpoint                        | Description               | Auth Required | Roles           |
| ------ | ------------------------------- | ------------------------- | ------------- | --------------- |
| POST   | `/applications`                 | Apply for job             | ✅ Yes        | JOB_SEEKER      |
| GET    | `/applications/my-applications` | Get my applications       | ✅ Yes        | JOB_SEEKER      |
| DELETE | `/applications/:id`             | Withdraw application      | ✅ Yes        | JOB_SEEKER      |
| GET    | `/applications/job/:jobId`      | Get job applications      | ✅ Yes        | EMPLOYER, ADMIN |
| PUT    | `/applications/:id/status`      | Update application status | ✅ Yes        | EMPLOYER, ADMIN |

### Applications Request/Response Examples

**Apply for Job:**

```bash
curl -X POST http://localhost:4000/api/v1/applications \
  -H "Authorization: Bearer {accessToken}" \
  -H "Content-Type: multipart/form-data" \
  -F "jobId=job-uuid" \
  -F "coverLetter=I am excited..." \
  -F "resume=@resume.pdf"
```

**Update Application Status:**

```bash
curl -X PUT http://localhost:4000/api/v1/applications/{id}/status \
  -H "Authorization: Bearer {accessToken}" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "SHORTLISTED"
  }'
```

---

## 👨‍💼 Admin Endpoints

| Method | Endpoint                  | Description         | Auth Required | Roles |
| ------ | ------------------------- | ------------------- | ------------- | ----- |
| GET    | `/admin/dashboard`        | Get dashboard stats | ✅ Yes        | ADMIN |
| GET    | `/admin/users`            | Get all users       | ✅ Yes        | ADMIN |
| PUT    | `/admin/users/:id/status` | Update user status  | ✅ Yes        | ADMIN |
| DELETE | `/admin/users/:id`        | Delete user         | ✅ Yes        | ADMIN |
| GET    | `/admin/jobs`             | Get all jobs        | ✅ Yes        | ADMIN |
| DELETE | `/admin/jobs/:id`         | Delete job          | ✅ Yes        | ADMIN |

### Admin Request/Response Examples

**Get Dashboard Stats:**

```bash
curl http://localhost:4000/api/v1/admin/dashboard \
  -H "Authorization: Bearer {accessToken}"
```

**Update User Status:**

```bash
curl -X PUT http://localhost:4000/api/v1/admin/users/{id}/status \
  -H "Authorization: Bearer {accessToken}" \
  -H "Content-Type: application/json" \
  -d '{
    "isActive": false
  }'
```

---

## 🔑 Authorization Roles

| Role           | Description          | Permissions                                         |
| -------------- | -------------------- | --------------------------------------------------- |
| **JOB_SEEKER** | Job applicant user   | Apply for jobs, manage applications, update profile |
| **EMPLOYER**   | Job poster user      | Post jobs, manage job listings, review applications |
| **ADMIN**      | System administrator | Full system access, manage users, manage jobs       |

---

## 📊 Response Format

All API endpoints return responses in the following format:

### Success Response

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Request completed successfully",
  "data": {},
  "timestamp": "2024-03-06T10:30:00.000Z"
}
```

### Error Response

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error description",
  "errors": null,
  "timestamp": "2024-03-06T10:30:00.000Z"
}
```

### Paginated Response

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Items retrieved successfully",
  "data": [],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  },
  "timestamp": "2024-03-06T10:30:00.000Z"
}
```

---

## 🔄 Status Codes

| Code    | Meaning                                 |
| ------- | --------------------------------------- |
| **200** | OK - Request successful                 |
| **201** | CREATED - Resource created successfully |
| **400** | BAD REQUEST - Invalid input             |
| **401** | UNAUTHORIZED - Authentication required  |
| **403** | FORBIDDEN - Access denied               |
| **404** | NOT FOUND - Resource not found          |
| **422** | UNPROCESSABLE ENTITY - Validation error |
| **500** | INTERNAL SERVER ERROR - Server error    |

---

## 🛡️ Authentication Header

Include your access token in the Authorization header:

```
Authorization: Bearer {accessToken}
```

Example:

```bash
curl http://localhost:4000/api/v1/users/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 📝 Notes

- All timestamps are in ISO 8601 format (UTC)
- Pagination defaults: page=1, limit=10
- File uploads are limited to 5MB
- Token expiration: Access token = 7 days, Refresh token = 30 days
