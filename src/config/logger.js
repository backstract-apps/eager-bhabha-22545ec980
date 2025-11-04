const winston = require('winston');
const LokiTransport = require('winston-loki');

const logLevel = process.env.LOG_LEVEL || 'info';
const lokiHost = process.env.LOKI_HOST || 'http://localhost:3100';

// Create winston logger
const logger = winston.createLogger({
  level: logLevel,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: {
    service: process.env.OTEL_SERVICE_NAME || '',
  },
  transports: [
    // Console transport
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
    
    // File transport
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});

// Add Loki transport if configured
if (process.env.NODE_ENV === 'production' && lokiHost) {
  logger.add(
    new LokiTransport({
      host: lokiHost,
      labels: {
        app: process.env.OTEL_SERVICE_NAME || '',
        environment: process.env.NODE_ENV || 'development',
      },
      json: true,
      format: winston.format.json(),
      replaceTimestamp: true,
      onConnectionError: (err) => {
        console.error('Loki connection error:', err);
      },
    })
  );
}

// Create logs directory if it doesn't exist
const { mkdirSync } = require('fs');
try {
  mkdirSync('logs', { recursive: true });
} catch (error) {
  // Directory might already exist
}

module.exports = { logger };