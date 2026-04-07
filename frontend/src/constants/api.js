// API Configuration
export const API_BASE_URL = 'http://localhost:5000/api';

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    ME: '/auth/me',
    REQUEST_OTP: '/auth/otp/request',
    VERIFY_OTP: '/auth/otp/verify',
  },
  USERS: {
    PROFILE: '/users/me',
    UPDATE_PROFILE: '/users/me',
  },
  PRODUCTS: '/products',
  CUSTOMER_PRODUCTS: '/customer-products',
  ORDERS: '/orders',
  SERVICES: '/services',
};

// Helper function to get full API URL
export const getApiUrl = (endpoint) => {
  return `${API_BASE_URL}${endpoint}`;
};