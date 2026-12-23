import { ENV } from '../config/env';

export const testData = {
  validUser: {
    email: ENV.LOGIN_EMAIL,
    password: ENV.LOGIN_PASSWORD
  },

  dashboard: {
    url: '/dashboard',
    loginUrl: /\/login$/
  }
};