import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import OtpInput from '../../components/auth/OtpInput';
import { authService } from '../../services/authService';
import { APP_NAME } from '../../constants/branding';

const ROLE_ROUTES = {
  admin:       '/admin/dashboard',
  subadmin:    '/subadmin/dashboard',
  distributor: '/distributor/dashboard',
  retailer:    '/retailer/dashboard',
  customer:    '/customer/home',
};

const VerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Get stored phone number
    const storedPhone = localStorage.getItem('phoneNumber');
    if (storedPhone) {
      setPhoneNumber(storedPhone);
    } else {
      // No phone number stored, redirect back
      toast.error('Phone number not found. Please try again.');
      navigate('/phone-login');
    }
  }, [navigate]);

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      toast.error('Please enter the 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      // Get stored confirmation result
      const confirmationResultStr = localStorage.getItem('confirmationResult');
      if (!confirmationResultStr) {
        throw new Error('OTP session expired. Please try again.');
      }

      const confirmationResult = JSON.parse(confirmationResultStr);

      // Verify OTP with Firebase
      const user = await authService.verifyOtp(confirmationResult, otp);

      // Clear stored data
      localStorage.removeItem('confirmationResult');
      localStorage.removeItem('phoneNumber');

      // Check if user exists in backend, if not create them
      try {
        // Try to find user by phone number
        const backendUser = await authService.getCurrentUser();
        if (backendUser) {
          // User exists, log them in
          localStorage.setItem('loginData', JSON.stringify({
            isLoggedIn: true,
            role: backendUser.data.user.role,
            email: backendUser.data.user.email,
            name: backendUser.data.user.name,
            phone: backendUser.data.user.phone,
          }));
          navigate(ROLE_ROUTES[backendUser.data.user.role] || '/customer/home');
        }
      } catch (error) {
        // User doesn't exist in backend, redirect to registration
        localStorage.setItem('phoneVerified', JSON.stringify({
          phone: phoneNumber,
          firebaseUid: user.uid,
        }));
        navigate('/phone-register');
      }

      toast.success('Phone verified successfully!');
    } catch (error) {
      console.error('OTP verification failed:', error);
      toast.error(error.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!phoneNumber) return;

    setLoading(true);
    try {
      const confirmationResult = await authService.sendOtp(phoneNumber);
      localStorage.setItem('confirmationResult', JSON.stringify(confirmationResult));
      toast.success('OTP resent successfully!');
    } catch (error) {
      console.error('Error resending OTP:', error);
      toast.error('Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF6F1] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A67C52]">
              <span className="text-2xl">🍳</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#2c2c2c]">{APP_NAME}</h1>
              <p className="text-sm text-[#8B7355]">Premium appliance care</p>
            </div>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-[#2c2c2c] mb-1">Verify OTP</h1>
            <p className="text-sm text-[#8B7355]">
              Enter the 6-digit code sent to{' '}
              <span className="font-medium text-[#2c2c2c]">{phoneNumber || 'your phone'}</span>
            </p>
          </div>

          <form onSubmit={handleVerifyOtp} className="space-y-6">
            {/* OTP Input */}
            <div>
              <label className="block text-sm font-medium text-[#2c2c2c] mb-4 text-center">
                Enter OTP
              </label>
              <div className="flex justify-center">
                <OtpInput length={6} value={otp} onChange={setOtp} />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full bg-gradient-to-r from-[#A67C52] to-[#8B5E3C] hover:from-[#8B5E3C] hover:to-[#5C3A21] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200"
            >
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>
          </form>

          {/* Resend + Back */}
          <div className="mt-6 flex items-center justify-between text-sm">
            <p className="text-[#8B7355]">
              Didn't get code?{' '}
              <button
                onClick={handleResend}
                disabled={loading}
                className="text-[#A67C52] hover:text-[#8B5E3C] font-medium disabled:opacity-50 transition-colors"
              >
                Resend
              </button>
            </p>
            <Link to="/phone-login" className="text-[#8B7355] hover:text-[#2c2c2c] transition-colors">
              ← Back
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-[#8B7355] mt-6">
          OTP is valid for 10 minutes
        </p>
      </div>
    </div>
  );
};

export default VerifyOtp;
