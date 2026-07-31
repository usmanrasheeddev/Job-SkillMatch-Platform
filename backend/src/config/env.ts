import dotenv from 'dotenv';
dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 4000,
  DB_URL: process.env.DB_URL || 'postgres://user:pass@localhost:5432/skillmatch',
  JWT_SECRET: process.env.JWT_SECRET || 'change-me',
};
