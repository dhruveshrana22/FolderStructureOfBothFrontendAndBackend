# Backend API Server

A production-ready Node.js/Express backend structure with best practices.

## Features

- ✅ Express.js RESTful API
- ✅ MongoDB with Mongoose
- ✅ JWT Authentication & Authorization
- ✅ Password Hashing with bcrypt
- ✅ Input Validation with express-validator
- ✅ Error Handling Middleware
- ✅ Logging with Winston
- ✅ File Upload with Multer
- ✅ Rate Limiting
- ✅ Security (Helmet, CORS)
- ✅ Environment Configuration
- ✅ Code Linting (ESLint)

## Project Structure

```
backend/
├── config/              # Configuration files
│   ├── database.js      # MongoDB connection
│   └── appConfig.js     # App configuration
├── controllers/         # Route controllers
│   ├── auth.controller.js
│   └── user.controller.js
├── middleware/          # Custom middleware
│   ├── auth.js          # Authentication & Authorization
│   ├── errorHandler.js  # Error handling
│   ├── notFound.js      # 404 handler
│   └── upload.js        # File upload
├── models/              # Mongoose models
│   └── User.model.js
├── routes/              # API routes
│   ├── index.js
│   ├── auth.routes.js
│   └── user.routes.js
├── services/            # Business logic services
│   └── email.service.js
├── utils/               # Utility functions
│   ├── asyncHandler.js
│   ├── jwt.js
│   ├── logger.js
│   ├── password.js
│   ├── responseHandler.js
│   └── validation.js
├── validators/          # Input validators
│   ├── auth.validator.js
│   └── user.validator.js
├── uploads/             # Uploaded files (gitignored)
├── logs/                # Log files (gitignored)
├── app.js               # Express app configuration
├── server.js            # Server entry point
├── package.json         # Dependencies
├── .env.example         # Environment variables example
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
   - MongoDB connection string
   - JWT secrets
   - Email configuration (optional)
   - Other settings

4. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## Environment Variables

See `.env.example` for all available environment variables.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `DELETE /api/users/profile` - Delete user profile
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID (Admin only)
- `PUT /api/users/:id` - Update user (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)

## Authentication

Most routes require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Error Handling

All errors are handled by the error handler middleware and return a consistent format:

```json
{
  "success": false,
  "message": "Error message",
  "errors": "Additional error details (development only)"
}
```

## Success Response Format

```json
{
  "success": true,
  "message": "Success message",
  "data": { ... }
}
```

## Logging

Logs are written to:
- Console (development)
- `logs/combined.log` (all logs)
- `logs/error.log` (errors only)

## Testing

```bash
npm test
```

## Linting

```bash
npm run lint
npm run lint:fix
```

## License

ISC


