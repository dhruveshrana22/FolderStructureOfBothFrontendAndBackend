# API Utility Documentation

This directory contains the common API utility functions for making API calls to the backend.

## Structure

```
lib/
├── api.ts                    # Core API utility with HTTP methods
├── api-services/
│   ├── auth.service.ts      # Authentication API service
│   └── user.service.ts      # User API service
├── index.ts                  # Central export file
└── README.md                 # This file
```

## Usage

### Basic API Calls

```typescript
import api, { ApiResponse } from '@/lib/api';

// GET request
const response = await api.get('/users/profile');
console.log(response.data);

// POST request
const result = await api.post('/auth/login', {
  email: 'user@example.com',
  password: 'password123'
});

// PUT request
await api.put('/users/profile', {
  name: 'John Doe',
  email: 'john@example.com'
});

// DELETE request
await api.delete('/users/profile');
```

### Using Service Functions

```typescript
import { authService, userService } from '@/lib';

// Authentication
const loginResponse = await authService.login({
  email: 'user@example.com',
  password: 'password123'
});

const registerResponse = await authService.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123'
});

// User operations
const profile = await userService.getProfile();
await userService.updateProfile({ name: 'Jane Doe' });
```

### Error Handling

```typescript
import api, { ApiError } from '@/lib/api';

try {
  const response = await api.get('/users/profile');
  console.log(response.data);
} catch (error) {
  const apiError = error as ApiError;
  console.error('Error:', apiError.message);
  console.error('Status:', apiError.status);
}
```

### Token Management

```typescript
import { setToken, removeToken, getToken } from '@/lib/api';

// Set token after login
setToken('your-jwt-token');

// Get current token
const token = getToken();

// Remove token on logout
removeToken();
```

### Request with Query Parameters

```typescript
import api from '@/lib/api';

// GET request with query params
const response = await api.get('/users', {
  params: {
    page: 1,
    limit: 10,
    search: 'john'
  }
});
```

### Request without Authentication

```typescript
import api from '@/lib/api';

// Public endpoint (no auth required)
const response = await api.post('/auth/register', {
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123'
}, {
  requireAuth: false
});
```

## Environment Variables

Create a `.env.local` file in the frontend root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

If not set, it defaults to `http://localhost:5000/api`.

## Features

- ✅ Automatic token management
- ✅ TypeScript support with type safety
- ✅ Error handling with consistent error format
- ✅ Automatic token refresh on 401 errors
- ✅ Query parameter support
- ✅ Request/response interceptors
- ✅ Network error handling

