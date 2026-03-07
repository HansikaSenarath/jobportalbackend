# Backend Professional Setup Guide

## 📁 Project Structure

Your backend now has a professional, well-organized structure with centralized configuration:

```
jobportalbackend/
├── src/
│   ├── common/                    # ✨ NEW: Centralized configuration
│   │   ├── index.js               # Main exports
│   │   ├── routes.js              # All API endpoints
│   │   ├── constants.js           # HTTP status, roles, enums
│   │   ├── response.js            # Standard response formatter
│   │   └── README.md              # Detailed documentation
│   │
│   ├── controllers/               # Route handlers
│   │   ├── auth.controller.js
│   │   ├── job.controller.js
│   │   ├── user.controller.js
│   │   ├── application.controller.js
│   │   └── admin.controller.js
│   │
│   ├── routes/                    # Route definitions (UPDATED)
│   │   ├── auth.routes.js
│   │   ├── job.routes.js
│   │   ├── user.routes.js
│   │   ├── application.routes.js
│   │   ├── admin.routes.js
│   │   └── index.js
│   │
│   ├── services/                  # Business logic
│   │   ├── auth.service.js
│   │   ├── job.service.js
│   │   ├── user.service.js
│   │   ├── application.service.js
│   │   └── admin.service.js
│   │
│   ├── middlewares/               # Express middlewares
│   │   ├── auth.middleware.js
│   │   ├── errorHandler.js
│   │   └── upload.middleware.js
│   │
│   ├── validators/                # Input validation
│   │   ├── auth.validator.js
│   │   └── job.validator.js
│   │
│   ├── utils/                     # Utility functions
│   │   └── errors.js
│   │
│   ├── app.js                     # Express app configuration
│   └── server.js                  # Server entry point
│
├── prisma/
│   ├── schema.prisma              # Database schema
│   └── seed.js                    # Seed data
│
├── .env                           # Environment variables
├── package.json                   # Dependencies
├── API_EXAMPLES.md                # API examples
├── API_ENDPOINTS.md               # ✨ NEW: Complete API reference
└── README.md                      # Project documentation
```

---

## 🚀 Key Features

### 1. ✨ Centralized Routes Configuration

All API endpoints defined in one place for easy management:

```javascript
// src/common/routes.js
const API_ROUTES = {
  Base: "/api/v1",

  Auth: {
    Base: "/auth",
    Register: "/register",
    Login: "/login",
    // ... more endpoints
  },

  Jobs: {
    Base: "/jobs",
    GetAll: "/",
    GetById: "/:id",
    // ... more endpoints
  },
};
```

### 2. 📦 Standard Response Format

All endpoints return consistent response structure:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Request completed successfully",
  "data": {},
  "timestamp": "2024-03-06T10:30:00.000Z"
}
```

### 3. 🔐 HTTP Status & Messages Constants

Centralized HTTP status codes and messages:

```javascript
const { HTTP_STATUS, HTTP_MESSAGES, USER_ROLES } = require("../common");

res
  .status(HTTP_STATUS.CREATED)
  .json(ResponseFormatter.created(data, HTTP_MESSAGES.CREATED_SUCCESS));
```

### 4. 🎯 Clean Route Definitions

Routes automatically use centralized configuration:

```javascript
const { API_ROUTES } = require("../common");
const router = express.Router();

router.post(API_ROUTES.Auth.Register, authController.register);
router.get(API_ROUTES.Jobs.GetAll, jobController.getAllJobs);
```

---

## 📚 Quick Start Usage

### Using Routes in Frontend

```javascript
// frontend/config/api.js
import { API_ROUTES } from "@/common/routes";

export const API = {
  auth: {
    register: `${API_BASE}/api/v1${API_ROUTES.Auth.Register}`,
    login: `${API_BASE}/api/v1${API_ROUTES.Auth.Login}`,
  },
  jobs: {
    list: `${API_BASE}/api/v1${API_ROUTES.Jobs.GetAll}`,
  },
};
```

### Using in Controllers

```javascript
const { ResponseFormatter, HTTP_STATUS, HTTP_MESSAGES } = require('../common');

async register(req, res, next) {
  try {
    const result = await authService.register(req.body);

    res.status(HTTP_STATUS.CREATED).json(
      ResponseFormatter.created(result, HTTP_MESSAGES.REGISTRATION_SUCCESS)
    );
  } catch (error) {
    next(error);
  }
}
```

---

## 📋 All Endpoints Quick Reference

### Authentication

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh-token` - Refresh JWT token
- `POST /api/v1/auth/logout` - Logout user
- `GET /api/v1/auth/me` - Get current user

### Jobs

- `GET /api/v1/jobs` - Get all jobs
- `GET /api/v1/jobs/:id` - Get job by ID
- `POST /api/v1/jobs` - Create job (EMPLOYER, ADMIN)
- `PUT /api/v1/jobs/:id` - Update job (EMPLOYER, ADMIN)
- `DELETE /api/v1/jobs/:id` - Delete job (EMPLOYER, ADMIN)
- `GET /api/v1/jobs/employer/my-jobs` - Get employer's jobs

### Users

- `GET /api/v1/users/profile` - Get user profile
- `PUT /api/v1/users/profile` - Update profile
- `POST /api/v1/users/profile/resume` - Upload resume
- `POST /api/v1/users/profile/image` - Upload profile image
- `PUT /api/v1/users/change-password` - Change password

### Applications

- `POST /api/v1/applications` - Apply for job
- `GET /api/v1/applications/my-applications` - Get my applications
- `DELETE /api/v1/applications/:id` - Withdraw application
- `GET /api/v1/applications/job/:jobId` - Get job applications
- `PUT /api/v1/applications/:id/status` - Update application status

### Admin

- `GET /api/v1/admin/dashboard` - Get dashboard stats
- `GET /api/v1/admin/users` - Get all users
- `PUT /api/v1/admin/users/:id/status` - Update user status
- `DELETE /api/v1/admin/users/:id` - Delete user
- `GET /api/v1/admin/jobs` - Get all jobs
- `DELETE /api/v1/admin/jobs/:id` - Delete job

---

## 🔧 Adding New Endpoints

When adding new features, follow this pattern:

### Step 1: Add to Routes Configuration

```javascript
// src/common/routes.js
NewFeature: {
  Base: "/new-feature",
  GetAll: "/",
  Create: "/",
  Update: "/:id",
  Delete: "/:id",
}
```

### Step 2: Create Route Handler

```javascript
// src/routes/new-feature.routes.js
const { API_ROUTES } = require("../common");
const router = express.Router();

router.get(API_ROUTES.NewFeature.GetAll, controller.getAll);
router.post(API_ROUTES.NewFeature.Create, controller.create);

module.exports = router;
```

### Step 3: Register in Main Routes

```javascript
// src/routes/index.js
app.use(API_ROUTES.NewFeature.Base, newFeatureRoutes);
```

### Step 4: Use Standard Response Format

```javascript
const { ResponseFormatter, HTTP_STATUS } = require("../common");

res
  .status(HTTP_STATUS.CREATED)
  .json(ResponseFormatter.created(data, "Feature created successfully"));
```

---

## 📖 Documentation Files

- **[API_ENDPOINTS.md](API_ENDPOINTS.md)** - Complete API endpoint reference with examples
- **[src/common/README.md](src/common/README.md)** - Detailed common module documentation
- **[src/common/routes.js](src/common/routes.js)** - All API routes configuration
- **[src/common/constants.js](src/common/constants.js)** - HTTP status codes and constants
- **[src/common/response.js](src/common/response.js)** - Response formatter class

---

## 🎯 Best Practices

✅ **DO:**

- Use `API_ROUTES` for all endpoint definitions
- Use `ResponseFormatter` for all responses
- Use `HTTP_STATUS` constants instead of magic numbers
- Use `USER_ROLES` for role checks
- Import from `src/common` for utilities

❌ **DON'T:**

- Hardcode routes in multiple places
- Use magic HTTP status codes (200, 400, etc.)
- Inconsistent response formats
- Mix string roles with constants

---

## 🧪 Testing the API

### With curl:

```bash
# Register
curl -X POST http://localhost:4000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "fullName": "Test User",
    "role": "job_seeker"
  }'

# Login
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get Jobs
curl http://localhost:4000/api/v1/jobs
```

### With Postman:

1. Import the API endpoints
2. Set environment variable: `base_url = http://localhost:4000`
3. Set variable: `token = {accessToken from login}`
4. Use `{{base_url}}/api/v1/auth/login` in requests

---

## 📞 Support

For questions about the API structure:

- See [src/common/README.md](src/common/README.md) for implementation details
- Check [API_ENDPOINTS.md](API_ENDPOINTS.md) for endpoint documentation
- Review example controllers for usage patterns

---

## ✨ Summary

Your backend now features:

- ✅ **Centralized routes configuration** - All endpoints in one place
- ✅ **Standard response format** - Consistent API responses
- ✅ **Professional structure** - Organized, maintainable code
- ✅ **Easy scalability** - Add new features following established patterns
- ✅ **Complete documentation** - API reference and guides

**Server Status:** Running on `http://localhost:4000` 🚀
