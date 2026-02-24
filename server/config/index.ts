import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  // Server Configuration
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // CORS Configuration
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  
  // API Configuration
  apiPrefix: '/api',
  apiVersion: 'v1',
  
  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',
  
  // External APIs (if needed)
  externalApiUrl: process.env.EXTERNAL_API_URL || '',
  externalApiKey: process.env.EXTERNAL_API_KEY || '',
};

export default config;
