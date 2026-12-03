import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  DATABASE_URL: process.env.DATABASE_URL || '',
  JWT_SECRET: process.env.JWT_SECRET || 'krorent_jwt_default_secret_dev_key_389271',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'krorent_refresh_default_secret_dev_key_918237',
  JWT_EXPIRES_IN: '7d',
  JWT_REFRESH_EXPIRES_IN: '30d',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
};

