const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { hashPassword } = require('../utils/password');
const User = require('../models/User.model');

/**
 * @desc    Get user profile
 * @route   GET /api/users/profile
 * @access  Private
 */
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId);
  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  sendSuccess(res, 200, 'Profile retrieved successfully', { user });
});

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 * @access  Private
 */
const updateProfile = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const user = await User.findById(req.user.userId);
  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  // Update fields
  if (name) user.name = name;
  if (email) {
    // Check if email is already taken
    const emailExists = await User.findOne({ email, _id: { $ne: user._id } });
    if (emailExists) {
      return sendError(res, 400, 'Email already in use');
    }
    user.email = email;
  }
  if (password) {
    user.password = await hashPassword(password);
  }

  await user.save();

  user.password = undefined;

  sendSuccess(res, 200, 'Profile updated successfully', { user });
});

/**
 * @desc    Delete user profile
 * @route   DELETE /api/users/profile
 * @access  Private
 */
const deleteProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId);
  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  await user.deleteOne();

  sendSuccess(res, 200, 'Profile deleted successfully');
});

/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Private/Admin
 */
const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const users = await User.find()
    .select('-password -refreshToken')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await User.countDocuments();

  sendSuccess(res, 200, 'Users retrieved successfully', {
    users,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

/**
 * @desc    Get user by ID
 * @route   GET /api/users/:id
 * @access  Private/Admin
 */
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password -refreshToken');
  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  sendSuccess(res, 200, 'User retrieved successfully', { user });
});

/**
 * @desc    Update user
 * @route   PUT /api/users/:id
 * @access  Private/Admin
 */
const updateUser = asyncHandler(async (req, res) => {
  const { name, email, role } = req.body;

  const user = await User.findById(req.params.id);
  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  if (name) user.name = name;
  if (email) {
    const emailExists = await User.findOne({ email, _id: { $ne: user._id } });
    if (emailExists) {
      return sendError(res, 400, 'Email already in use');
    }
    user.email = email;
  }
  if (role) user.role = role;

  await user.save();

  user.password = undefined;
  user.refreshToken = undefined;

  sendSuccess(res, 200, 'User updated successfully', { user });
});

/**
 * @desc    Delete user
 * @route   DELETE /api/users/:id
 * @access  Private/Admin
 */
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  await user.deleteOne();

  sendSuccess(res, 200, 'User deleted successfully');
});

module.exports = {
  getProfile,
  updateProfile,
  deleteProfile,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};


