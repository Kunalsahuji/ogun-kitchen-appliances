import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiPhone, FiArrowLeft } from 'react-icons/fi';
import { authService } from '../../services/authService';
import PhoneInput from '../../components/auth/PhoneInput';
import { APP_LOGO, APP_NAME } from '../../constants/branding';

const PhoneLogin = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (!phoneNumber || phoneNumber.length !== 10) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    try {
      const fullPhoneNumber = `+91${phoneNumber}`;
      const confirmationResult = await authService.sendOtp(fullPhoneNumber);

      // Store confirmation result for verification
      localStorage.setItem('confirmationResult', JSON.stringify(confirmationResult));
      localStorage.setItem('phoneNumber', fullPhoneNumber);

      toast.success('OTP sent to your phone!');

      // Navigate to OTP verification
      navigate('/verify-otp');
    } catch (error) {
      console.error('Error sending OTP:', error);
      toast.error(error.message || 'Failed to send OTP. Please try again.');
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
              <img src={APP_LOGO} alt={`${APP_NAME} logo`} className="h-8 w-8 object-contain" />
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
            <h2 className="text-2xl font-bold text-[#2c2c2c] mb-2">Login with Phone</h2>
            <p className="text-[#8B7355]">We'll send you a verification code</p>
          </div>

          <form onSubmit={handleSendOtp} className="space-y-6">
            <PhoneInput
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
              required
            />

            <button
              type="submit"
              disabled={loading || phoneNumber.length !== 10}
              className="w-full bg-gradient-to-r from-[#A67C52] to-[#8B5E3C] hover:from-[#8B5E3C] hover:to-[#5C3A21] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending OTP...
                </>
              ) : (
                <>
                  <FiPhone className="w-4 h-4" />
                  Send OTP
                </>
              )}
            </button>
          </form>

          {/* Back to login options */}
          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/login-hub')}
              className="inline-flex items-center gap-2 text-[#8B7355] hover:text-[#5C3A21] transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" />
              Other login options
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-[#8B7355] mt-6">
          By continuing, you agree to our Terms & Conditions and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default PhoneLogin;