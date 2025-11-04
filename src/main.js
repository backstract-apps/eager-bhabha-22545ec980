require('reflect-metadata');
const dotenv = require('dotenv');
// Load environment variables first
dotenv.config();
// Initialize telemetry before importing other modules
const { setupTelemetryAndLogging } = require('./config/telemetry');
setupTelemetryAndLogging();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const { initializeDatabase } = require('./database/database');
const router = require('./routes/routes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { prometheusMiddleware, metricsHandler } = require('./middleware/metrics');
const { logger } = require('./config/logger');
const { swaggerSpec } = require('./config/swagger');
const app = express();
const port = process.env.PORT || 7070;
const apiPrefix = process.env.API_PREFIX || '/us-west-1-backstractelb-fceb3d-coll-1a31ba76aa554403afd94c7d9c81eebb/api';

// Middleware
app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['*'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Prometheus metrics middleware
app.use(prometheusMiddleware);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Metrics endpoint
app.get('/metrics', metricsHandler);

// API routes
app.use(apiPrefix, router);

// Swagger UI setup
const swaggerOptions = {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Mayson Generated APIs - eager-bhabha-22545ec980',
  swaggerOptions: {
    persistAuthorization: true,
  },
};

app.use('/us-west-1-backstractelb-fceb3d-coll-1a31ba76aa554403afd94c7d9c81eebb/docs', 
  swaggerUi.serve, 
  swaggerUi.setup(swaggerSpec, swaggerOptions)
);

// OpenAPI JSON endpoint
app.get('/us-west-1-backstractelb-fceb3d-coll-1a31ba76aa554403afd94c7d9c81eebb/openapi.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    // Initialize database
    await initializeDatabase();
    
    // Start HTTP server
    app.listen(port, () => {
      logger.info(`🚀 Server running on http://127.0.0.1:${port}`, {
        port,
        apiPrefix,
        environment: process.env.NODE_ENV || 'development',
      });
      logger.info(`📚 API Documentation: http://127.0.0.1:${port}/us-west-1-backstractelb-fceb3d-coll-1a31ba76aa554403afd94c7d9c81eebb/docs`);
      logger.info(`📊 Metrics: http://127.0.0.1:${port}/metrics`);
    });
  } catch (error) {
    logger.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', () => {
  logger.info('🛑 Received SIGINT, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  logger.info('🛑 Received SIGTERM, shutting down gracefully...');
  process.exit(0);
});

// Start the server
if (require.main === module) {
  startServer().catch((error) => {
    logger.error('❌ Failed to start application:', error);
    process.exit(1);
  });
}

module.exports = { app };