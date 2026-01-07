# Quick Start Guide - API Utility

## Installation

The API utility is already set up. Just import and use it!

## Basic Usage

### 1. Import the API utility

```typescript
import api from '@/lib/api';
// or
import { authService, userService } from '@/lib';
```

### 2. Make API calls

```typescript
// Simple GET request
const response = await api.get('/users/profile');

// POST request with data
const result = await api.post('/auth/login', {
  email: 'user@example.com',
  password: 'password123'
});
```

### 3. Use service functions (Recommended)

```typescript
import { authService } from '@/lib';

// Login
const response = await authService.login({
  email: 'user@example.com',
  password: 'password123'
});

// The token is automatically stored after successful login
```

## Environment Setup

Create a `.env.local` file in the `frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

If not set, it defaults to `http://localhost:5000/api`.

## Common Patterns

### Error Handling

```typescript
try {
  const response = await authService.login(credentials);
  if (response.success) {
    // Handle success
  }
} catch (error) {
  // Handle error
  console.error(error.message);
}
```

### Check Authentication Status

```typescript
import { getToken } from '@/lib/api';

const isAuthenticated = !!getToken();
```

### Logout

```typescript
import { authService } from '@/lib';

await authService.logout();
// Token is automatically removed
```

## Available Services

- **authService**: Authentication operations (login, register, logout, etc.)
- **userService**: User profile operations (get, update, delete)

## Full Documentation

See `README.md` for complete documentation.

