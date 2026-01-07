/**
 * Example Usage of API Utility
 * This file demonstrates how to use the API utility in React components
 */

'use client';

import { useState } from 'react';
import api, { authService, userService } from '@/lib';

// Example 1: Login Component
export function LoginExample() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await authService.login({ email, password });
      
      if (response.success && response.data) {
        console.log('Login successful:', response.data.user);
        // Redirect to dashboard or update UI
        // router.push('/dashboard');
      }
    } catch (err) {
      const apiError = err;
      setError(apiError.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      {error && <div className="error">{error}</div>}
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}

// Example 2: User Profile Component
export function ProfileExample() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user profile on component mount
  const fetchProfile = async () => {
    try {
      const response = await userService.getProfile();
      
      if (response.success && response.data) {
        setUser(response.data);
      }
    } catch (err) {
      const apiError = err;
      setError(apiError.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   fetchProfile();
  // }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>No user data</div>;

  return (
    <div>
      <h1>Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

// Example 3: Register Component
export function RegisterExample() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await authService.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      if (response.success) {
        setSuccess(true);
        // Redirect to login or dashboard
        // router.push('/dashboard');
      }
    } catch (err) {
      const apiError = err;
      setError(apiError.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Name"
        required
      />
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        placeholder="Password"
        required
      />
      <input
        type="password"
        value={formData.confirmPassword}
        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
        placeholder="Confirm Password"
        required
      />
      {error && <div className="error">{error}</div>}
      {success && <div className="success">Registration successful!</div>}
      <button type="submit" disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
}

// Example 4: Using API directly (without service)
export function DirectApiExample() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      // Using the core API utility directly
      const response = await api.get('/users/profile');
      
      if (response.success && response.data) {
        setData(response.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div>
      <button onClick={fetchData}>Fetch Profile</button>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}


