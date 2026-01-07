const { sendError } = require('../utils/responseHandler');

/**
 * 404 Not Found middleware
 */
const notFound = (req, res, next) => {
  sendError(res, 404, `Route ${req.originalUrl} not found`);
};

module.exports = notFound;


