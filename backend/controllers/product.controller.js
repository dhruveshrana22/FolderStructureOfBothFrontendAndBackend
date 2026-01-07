const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const Product = require('../models/Product.model');

/**
 * @desc    Get all products
 * @route   GET /api/products
 * @access  Public
 */
const getAllProducts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  // Build filter object
  const filter = {};
  
  if (req.query.category) {
    filter.category = req.query.category;
  }
  
  if (req.query.isActive !== undefined) {
    filter.isActive = req.query.isActive === 'true';
  }
  
  if (req.query.search) {
    filter.$text = { $search: req.query.search };
  }
  
  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) {
      filter.price.$gte = parseFloat(req.query.minPrice);
    }
    if (req.query.maxPrice) {
      filter.price.$lte = parseFloat(req.query.maxPrice);
    }
  }

  // Build sort object
  let sort = { createdAt: -1 };
  if (req.query.sortBy) {
    const sortField = req.query.sortBy;
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
    sort = { [sortField]: sortOrder };
  }

  const products = await Product.find(filter)
    .populate('createdBy', 'name email')
    .skip(skip)
    .limit(limit)
    .sort(sort);

  const total = await Product.countDocuments(filter);

  sendSuccess(res, 200, 'Products retrieved successfully', {
    products,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

/**
 * @desc    Get single product
 * @route   GET /api/products/:id
 * @access  Public
 */
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    'createdBy',
    'name email'
  );

  if (!product) {
    return sendError(res, 404, 'Product not found');
  }

  sendSuccess(res, 200, 'Product retrieved successfully', { product });
});

/**
 * @desc    Create new product
 * @route   POST /api/products
 * @access  Private
 */
const createProduct = asyncHandler(async (req, res) => {
  // Check if SKU already exists
  if (req.body.sku) {
    const existingProduct = await Product.findOne({ sku: req.body.sku.toUpperCase() });
    if (existingProduct) {
      return sendError(res, 400, 'Product with this SKU already exists');
    }
    req.body.sku = req.body.sku.toUpperCase();
  }

  // Add createdBy field
  req.body.createdBy = req.user.userId;

  const product = await Product.create(req.body);

  await product.populate('createdBy', 'name email');

  sendSuccess(res, 201, 'Product created successfully', { product });
});

/**
 * @desc    Update product
 * @route   PUT /api/products/:id
 * @access  Private
 */
const updateProduct = asyncHandler(async (req, res) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    return sendError(res, 404, 'Product not found');
  }

  // Check if user is the creator or admin
  if (product.createdBy.toString() !== req.user.userId && req.user.role !== 'admin') {
    return sendError(res, 403, 'Not authorized to update this product');
  }

  // Check if SKU is being updated and already exists
  if (req.body.sku && req.body.sku !== product.sku) {
    const existingProduct = await Product.findOne({
      sku: req.body.sku.toUpperCase(),
      _id: { $ne: product._id },
    });
    if (existingProduct) {
      return sendError(res, 400, 'Product with this SKU already exists');
    }
    req.body.sku = req.body.sku.toUpperCase();
  }

  // Update product
  product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  ).populate('createdBy', 'name email');

  sendSuccess(res, 200, 'Product updated successfully', { product });
});

/**
 * @desc    Delete product
 * @route   DELETE /api/products/:id
 * @access  Private
 */
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return sendError(res, 404, 'Product not found');
  }

  // Check if user is the creator or admin
  if (product.createdBy.toString() !== req.user.userId && req.user.role !== 'admin') {
    return sendError(res, 403, 'Not authorized to delete this product');
  }

  await product.deleteOne();

  sendSuccess(res, 200, 'Product deleted successfully');
});

/**
 * @desc    Get products by category
 * @route   GET /api/products/category/:category
 * @access  Public
 */
const getProductsByCategory = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const products = await Product.find({
    category: req.params.category,
    isActive: true,
  })
    .populate('createdBy', 'name email')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Product.countDocuments({
    category: req.params.category,
    isActive: true,
  });

  sendSuccess(res, 200, 'Products retrieved successfully', {
    products,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
};

