import { signInWithPhoneNumber, RecaptchaVerifier } from 'firebase/auth';
import { auth } from '../firebase/firebase';
import { apiService } from './apiService';

export const authService = {
  // Backend Authentication (JWT-based)
  async register(userData) {
    try {
      const response = await apiService.register(userData);
      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('loginData', JSON.stringify({
          isLoggedIn: true,
          role: response.data.user.role,
          email: response.data.user.email,
          name: response.data.user.name,
        }));
      }
      return response;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  },

  async login(credentials) {
    try {
      const response = await apiService.login(credentials);
      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('loginData', JSON.stringify({
          isLoggedIn: true,
          role: response.data.user.role,
          email: response.data.user.email,
          name: response.data.user.name,
        }));
      }
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  async logout() {
    try {
      // Clear backend token
      localStorage.removeItem('token');
      localStorage.removeItem('loginData');

      // Also logout from Firebase if needed
      await auth.signOut();
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  },

  async requestEmailOtp(email) {
    try {
      const response = await apiService.requestEmailOtp({ email });
      return response;
    } catch (error) {
      console.error('Request email OTP failed:', error);
      throw error;
    }
  },

  async verifyEmailOtp(email, otp) {
    try {
      const response = await apiService.verifyEmailOtp({ email, otp });
      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('loginData', JSON.stringify({
          isLoggedIn: true,
          role: response.data.user.role,
          email: response.data.user.email,
          name: response.data.user.name,
        }));
      }
      return response;
    } catch (error) {
      console.error('Verify email OTP failed:', error);
      throw error;
    }
  },

  // Firebase OTP Authentication (for phone verification)
  async sendOtp(phoneNumber) {
    try {
      const recaptchaVerifier = new RecaptchaVerifier('recaptcha-container', {
        size: 'invisible',
      }, auth);

      const confirmationResult = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        recaptchaVerifier
      );

      return confirmationResult;
    } catch (error) {
      console.error('Error sending OTP:', error);
      throw error;
    }
  },

  async verifyOtp(confirmationResult, otp) {
    try {
      const result = await confirmationResult.confirm(otp);
      return result.user;
    } catch (error) {
      console.error('Error verifying OTP:', error);
      throw error;
    }
  },

  // Utility methods
  isAuthenticated() {
    const loginData = JSON.parse(localStorage.getItem('loginData') || '{}');
    return loginData.isLoggedIn === true;
  },

  getUserRole() {
    const loginData = JSON.parse(localStorage.getItem('loginData') || '{}');
    return loginData.role;
  },

  getToken() {
    return localStorage.getItem('token');
  },
};
