import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  BASE_URL: process.env.BASE_URL || 'https://wowcolor-dev.steradian.id',

  LOGIN_EMAIL: process.env.LOGIN_EMAIL || '',

  LOGIN_PASSWORD: process.env.LOGIN_PASSWORD || '',

  TIMEOUT: Number(process.env.TIMEOUT || 30000)
};