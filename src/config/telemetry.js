const { logger } = require('./logger');

const setupTelemetryAndLogging = () => {
  try {
    const serviceName = process.env.OTEL_SERVICE_NAME || '';
    
    logger.info('✅ Telemetry and logging initialized successfully', {
      serviceName,
      note: 'OpenTelemetry disabled for simplified setup - can be re-enabled later',
    });

    // Note: OpenTelemetry setup has been simplified for initial deployment
    // To re-enable full telemetry, install the required packages:
    // npm install @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node
    // npm install @opentelemetry/exporter-otlp-grpc @opentelemetry/exporter-otlp-http

  } catch (error) {
    logger.error('❌ Failed to initialize telemetry', error);
    // Don't throw - allow app to continue
  }
};

module.exports = { setupTelemetryAndLogging };