const { logger } = require('../config/logger');

const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 500;
  
  // Log detailed error information
  logger.error(`Exception in ${req.method} ${req.path}: ${err.message}`, {
    error: err.name,
    stack: err.stack,
    method: req.method,
    path: req.path,
    statusCode,
  });

  // Check for specific error types and provide better messages
  let errorMessage = err.message;
  if (errorMessage.includes('Expecting value: line 1 column 1')) {
    errorMessage = 'Failed to parse platform API response - resource may not exist or endpoint unavailable';
  } else if (errorMessage.includes('404') || errorMessage.includes('Not Found')) {
    errorMessage = 'Resource not found on platform - check resource configuration and permissions';
  }

  res.status(statusCode).json({
    status: statusCode.toString(),
    message: `Global exception caught: ${errorMessage}`,
  });
};

const notFoundHandler = (req, res) => {
  res.status(404).json({
    status: '404',
    message: `Route ${req.method} ${req.path} not found`,
  });
};

module.exports = { errorHandler, notFoundHandler };