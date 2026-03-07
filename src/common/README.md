# Common Module Documentation

The `common` folder contains centralized configurations, constants, and utilities used throughout the backend API.

## Files Overview

### 1. **routes.js** - API Routes Configuration

Centralized definition of all API endpoints.

#### Usage in Routes:

```javascript
const { API_ROUTES, buildRoute } = require("../common");
const express = require("express");
const authController = require("../controllers/auth.controller");

const router = express.Router();

// Using configured routes
router.post(API_ROUTES.Auth.Register, authController.register);
router.post(API_ROUTES.Auth.Login, authController.login);
router.post(API_ROUTES.Auth.Logout, authController.logout);

module.exports = router;
```

#### Usage in Frontend Configuration:

```javascript
// frontend/lib/api-config.js
import { API_ROUTES } from "@/lib/api-routes";

export const API_ENDPOINTS = {
  auth: {
    register: `${process.env.NEXT_PUBLIC_API_BASE}/api/v1${API_ROUTES.Auth.Register}`,
    login: `${process.env.NEXT_PUBLIC_API_BASE}/api/v1${API_ROUTES.Auth.Login}`,
  },
  jobs: {
    list: `${process.env.NEXT_PUBLIC_API_BASE}/api/v1${API_ROUTES.Jobs.GetAll}`,
    detail: `${process.env.NEXT_PUBLIC_API_BASE}/api/v1${API_ROUTES.Jobs.GetById}`,
  },
};
```

---

### 2. **constants.js** - Application Constants

HTTP status codes, messages, enums, and configuration constants.

#### HTTP Status Codes:

```javascript
const { HTTP_STATUS } = require("../common");

res.status(HTTP_STATUS.OK).json(data); // 200
res.status(HTTP_STATUS.CREATED).json(data); // 201
res.status(HTTP_STATUS.BAD_REQUEST).json(error); // 400
res.status(HTTP_STATUS.UNAUTHORIZED).json(error); // 401
res.status(HTTP_STATUS.NOT_FOUND).json(error); // 404
```

#### User Roles:

```javascript
const { USER_ROLES } = require("../common");

if (user.role === USER_ROLES.ADMIN) {
  // Admin logic
}
```

#### Job Types:

```javascript
const { JOB_TYPES } = require("../common");

const availableJobTypes = [
  JOB_TYPES.FULL_TIME,
  JOB_TYPES.PART_TIME,
  JOB_TYPES.REMOTE,
];
```

#### Application Status:

```javascript
const { APPLICATION_STATUS } = require("../common");

application.status = APPLICATION_STATUS.PENDING;
```

#### Pagination:

```javascript
const { PAGINATION } = require("../common");

const page = req.query.page || PAGINATION.DEFAULT_PAGE;
const limit = Math.min(
  req.query.limit || PAGINATION.DEFAULT_LIMIT,
  PAGINATION.MAX_LIMIT,
);
```

---

### 3. **response.js** - Response Formatter

Standardized response format for all API endpoints.

#### Success Response:

```javascript
const { ResponseFormatter } = require("../common");

res.json(ResponseFormatter.success(userData, "User retrieved successfully"));
// Output: { success: true, statusCode: 200, message: '...', data: {...}, timestamp: '...' }
```

#### Created Response:

```javascript
res
  .status(HTTP_STATUS.CREATED)
  .json(ResponseFormatter.created(newUser, "User created successfully"));
// Output: { success: true, statusCode: 201, message: '...', data: {...}, timestamp: '...' }
```

#### Error Response:

```javascript
res
  .status(HTTP_STATUS.BAD_REQUEST)
  .json(ResponseFormatter.error("Invalid input", HTTP_STATUS.BAD_REQUEST));
// Output: { success: false, statusCode: 400, message: 'Invalid input', errors: null, timestamp: '...' }
```

#### Paginated Response:

```javascript
const users = [...]; // array of users
const total = 100;
const page = 1;
const limit = 10;

res.json(ResponseFormatter.paginated(users, total, page, limit, 'Users retrieved successfully'));
// Output: {
//   success: true,
//   statusCode: 200,
//   message: 'Users retrieved successfully',
//   data: [...],
//   pagination: {
//     total: 100,
//     page: 1,
//     limit: 10,
//     totalPages: 10,
//     hasNextPage: true,
//     hasPrevPage: false
//   },
//   timestamp: '...'
// }
```

#### Validation Error Response:

```javascript
res.status(HTTP_STATUS.UNPROCESSABLE_ENTITY).json(
  ResponseFormatter.validationError([
    { field: "email", message: "Invalid email format" },
    { field: "password", message: "Password too short" },
  ]),
);
```

---

## Complete Example: Auth Controller Update

```javascript
const {
  ResponseFormatter,
  HTTP_STATUS,
  HTTP_MESSAGES,
  USER_ROLES,
} = require("../common");
const authService = require("../services/auth.service");

class AuthController {
  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);

      res
        .status(HTTP_STATUS.CREATED)
        .json(
          ResponseFormatter.created(result, HTTP_MESSAGES.REGISTRATION_SUCCESS),
        );
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);

      res.json(ResponseFormatter.success(result, HTTP_MESSAGES.LOGIN_SUCCESS));
    } catch (error) {
      next(error);
    }
  }

  async logout(req, res, next) {
    try {
      res.json(ResponseFormatter.success(null, HTTP_MESSAGES.LOGOUT_SUCCESS));
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
```

---

## Complete Example: Updated Auth Routes

```javascript
const { API_ROUTES } = require("../common");
const express = require("express");
const authController = require("../controllers/auth.controller");
const {
  validateRegister,
  validateLogin,
} = require("../validators/auth.validator");
const { authenticate } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post(
  API_ROUTES.Auth.Register,
  validateRegister,
  authController.register,
);
router.post(API_ROUTES.Auth.Login, validateLogin, authController.login);
router.post(API_ROUTES.Auth.RefreshToken, authController.refreshToken);
router.post(API_ROUTES.Auth.Logout, authenticate, authController.logout);
router.get(
  API_ROUTES.Auth.GetCurrentUser,
  authenticate,
  authController.getCurrentUser,
);

module.exports = router;
```

---

## Best Practices

✅ **Always use constants** instead of hardcoded strings
✅ **Use ResponseFormatter** for consistent API responses
✅ **Reference routes from routes.js** instead of hardcoding paths
✅ **Use HTTP_STATUS** instead of magic numbers
✅ **Import from common/index.js** for cleaner imports

### ❌ Don't Do This:

```javascript
res.status(200).json({ success: true, data: user });
router.post("/auth/register", authController.register);
if (user.role === "ADMIN") {
}
```

### ✅ Do This Instead:

```javascript
res.json(ResponseFormatter.success(user));
router.post(API_ROUTES.Auth.Register, authController.register);
if (user.role === USER_ROLES.ADMIN) {
}
```

---

## Import Examples

```javascript
// Import everything from common
const {
  API_ROUTES,
  HTTP_STATUS,
  ResponseFormatter,
  USER_ROLES,
} = require("../common");

// Or import specific modules
const { API_ROUTES } = require("../common/routes");
const { HTTP_STATUS, HTTP_MESSAGES } = require("../common/constants");
const ResponseFormatter = require("../common/response");
```

---

## Folder Structure

```
src/
├── common/
│   ├── index.js          (Main export)
│   ├── routes.js         (API endpoints)
│   ├── constants.js      (HTTP status, messages, enums)
│   ├── response.js       (Response formatter)
│   └── README.md         (This file)
├── controllers/
├── routes/
├── services/
├── middlewares/
└── validators/
```

---

## Adding New Routes

When adding new endpoints:

1. **Add to `common/routes.js`:**

```javascript
Auth: {
  Base: "/auth",
  Register: "/register",          // ✅ Already defined
  Login: "/login",                // ✅ Already defined
  VerifyEmail: "/verify-email",   // ✨ New endpoint
}
```

2. **Use in route file:**

```javascript
router.post(API_ROUTES.Auth.VerifyEmail, authController.verifyEmail);
```

3. **Use in response:**

```javascript
res.json(ResponseFormatter.success(verificationData));
```

This ensures all endpoints are documented in one place! 📍
