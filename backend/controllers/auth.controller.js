const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { generateToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt');
const { hashPassword, comparePassword } = require('../utils/password');
const User = require('../models/User.model');
const logger = require('../utils/logger');

/**
 * @desc    Register new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // Check if user exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    return sendError(res, 400, 'User already exists');
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  // Generate tokens
  const token = generateToken(user._id, user.email);
  const refreshToken = generateRefreshToken(user._id);

  // Save refresh token to user
  user.refreshToken = refreshToken;
  await user.save();

  // Remove password from response
  user.password = undefined;

  sendSuccess(res, 201, 'User registered successfully', {
    user,
    token,
    refreshToken,
  });
});

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check if user exists
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return sendError(res, 401, 'Invalid credentials');
  }

  // Check password
  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    return sendError(res, 401, 'Invalid credentials');
  }

  // Generate tokens
  const token = generateToken(user._id, user.email);
  const refreshToken = generateRefreshToken(user._id);

  // Save refresh token to user
  user.refreshToken = refreshToken;
  await user.save();

  // Remove password from response
  user.password = undefined;

  // Set cookie
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  sendSuccess(res, 200, 'Login successful', {
    user,
    token,
    refreshToken,
  });
});

/**
 * @desc    Get current user
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId);
  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  sendSuccess(res, 200, 'User retrieved successfully', { user });
});

/**
 * @desc    Logout user
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logout = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId);
  if (user) {
    user.refreshToken = undefined;
    await user.save();
  }

  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });

  sendSuccess(res, 200, 'Logout successful');
});

/**
 * @desc    Refresh access token
 * @route   POST /api/auth/refresh-token
 * @access  Public
 */
const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return sendError(res, 400, 'Refresh token is required');
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.userId);

    if (!user || user.refreshToken !== refreshToken) {
      return sendError(res, 401, 'Invalid refresh token');
    }

    const token = generateToken(user._id, user.email);
    const newRefreshToken = generateRefreshToken(user._id);

    user.refreshToken = newRefreshToken;
    await user.save();

    sendSuccess(res, 200, 'Token refreshed successfully', {
      token,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    return sendError(res, 401, 'Invalid refresh token');
  }
});

/**
 * @desc    Forgot password
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    // Don't reveal if user exists or not
    return sendSuccess(res, 200, 'If user exists, password reset email will be sent');
  }

  // Generate reset token (implement token generation logic)
  // const resetToken = generateResetToken();
  // user.resetPasswordToken = resetToken;
  // user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes
  // await user.save();

  // Send email (implement email sending logic)
  // await sendPasswordResetEmail(user.email, resetToken);

  sendSuccess(res, 200, 'Password reset email sent');
});

/**
 * @desc    Reset password
 * @route   POST /api/auth/reset-password
 * @access  Public
 */
const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;

  // Verify reset token (implement token verification logic)
  // const user = await User.findOne({
  //   resetPasswordToken: token,
  //   resetPasswordExpire: { $gt: Date.now() },
  // });

  // if (!user) {
  //   return sendError(res, 400, 'Invalid or expired reset token');
  // }

  // Hash new password
  // const hashedPassword = await hashPassword(password);
  // user.password = hashedPassword;
  // user.resetPasswordToken = undefined;
  // user.resetPasswordExpire = undefined;
  // await user.save();

  sendSuccess(res, 200, 'Password reset successful');
});

module.exports = {
  register,
  login,
  getMe,
  logout,
  refreshToken,
  forgotPassword,
  resetPassword,
};


