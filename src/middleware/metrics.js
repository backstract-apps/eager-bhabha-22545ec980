const { register, Counter, Histogram, Gauge } = require('prom-client');
const { logger } = require('../config/logger');

// Prometheus core metrics
const REQUEST_COUNT = new Counter({
  name: 'http_requests_total',
  help: 'Total HTTP requests',
  labelNames: ['method', 'endpoint', 'http_status'],
});

const REQUEST_LATENCY = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request latency',
  labelNames: ['method', 'endpoint', 'http_status'],
});

const IN_PROGRESS = new Gauge({
  name: 'http_requests_in_progress',
  help: 'HTTP requests in progress',
});

const prometheusMiddleware = (req, res, next) => {
  const method = req.method;
  const path = req.path;
  const startTime = Date.now();
  let statusCode;

  IN_PROGRESS.inc(); // Increment in-progress requests

  // Log incoming request details for file uploads
  if (path.includes('file-upload')) {
    logger.info('Incoming file upload request', {
      method,
      path,
      query: req.query,
      headers: req.headers,
    });
  }

  // Override res.end to capture response details
  const originalEnd = res.end.bind(res);
  res.end = function(chunk, encoding, cb) {
    statusCode = res.statusCode;
    const duration = (Date.now() - startTime) / 1000; // Convert to seconds
    const processTime = Date.now() - startTime;

    // Skip logging for metrics and health endpoints
    if (!path.includes('/metrics') && !path.includes('/loki')) {
      let emoji = '➡️';
      let logLevel = 'info';

      if (statusCode >= 200 && statusCode < 300) {
        emoji += ' ✅'; // Success
        logLevel = 'info';
      } else if (statusCode >= 300 && statusCode < 400) {
        emoji += ' ↪️'; // Redirection
        logLevel = 'info';
      } else if (statusCode >= 400 && statusCode < 500) {
        emoji += ' ⚠️'; // Client Error
        logLevel = 'warn';
      } else {
        emoji += ' ❌'; // Server Error
        logLevel = 'error';
      }

      logger[logLevel](`${emoji} ${method} ${path} Status: ${statusCode} ⏱️ Time: ${processTime.toFixed(2)}ms`, {
        method,
        path,
        statusCode,
        duration: processTime,
      });

      // For errors, try to log response body if available
      if (statusCode >= 400 && chunk) {
        try {
          const responseBody = chunk.toString().substring(0, 500);
          logger.error('Error response body', { responseBody });
        } catch (error) {
          // Ignore errors in logging response body
        }
      }
    }

    // Record Prometheus metrics
    REQUEST_COUNT.labels(method, path, statusCode.toString()).inc();
    REQUEST_LATENCY.labels(method, path, statusCode.toString()).observe(duration);
    IN_PROGRESS.dec(); // Decrement in-progress requests

    // Call original end method with proper arguments
    if (typeof chunk === 'function') {
      return originalEnd(chunk);
    } else if (typeof encoding === 'function') {
      return originalEnd(chunk, encoding);
    } else {
      return originalEnd(chunk, encoding, cb);
    }
  };

  next();
};

// Metrics endpoint handler
const metricsHandler = async (req, res) => {
  try {
    const metrics = await register.metrics();
    res.set('Content-Type', register.contentType);
    res.end(metrics);
  } catch (error) {
    res.status(500).end('Error generating metrics');
  }
};

module.exports = { REQUEST_COUNT, REQUEST_LATENCY, IN_PROGRESS, prometheusMiddleware, metricsHandler };