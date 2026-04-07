import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiArrowLeft } from 'react-icons/fi';
import { authService } from '../../services/authService';
import { APP_LOGO, APP_NAME } from '../../constants/branding';

const PhoneRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(null);

  useEffect(() => {
    // Get phone verification data
    const verifiedData = localStorage.getItem('phoneVerified');
    if (verifiedData) {
      setPhoneVerified(JSON.parse(verifiedData));
    } else {
      // No verification data, redirect to phone login
      toast.error('Phone verification required');
      navigate('/phone-login');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!phoneVerified) {
      toast.error('Phone verification data missing');
      return;
    }

    setLoading(true);
    try {
      // Register user with backend
      const response = await authService.register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: phoneVerified.phone.replace('+91', ''), // Remove +91 prefix
        role: 'customer',
        firebaseUid: phoneVerified.firebaseUid, // Optional: store Firebase UID
      });

      // Clear verification data
      localStorage.removeItem('phoneVerified');

      toast.success('Account created successfully!');

      // Navigate to customer dashboard
      navigate('/customer/home');
    } catch (error) {
      console.error('Registration failed:', error);
      toast.error(error.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!phoneVerified) {
    return (
      <div className="min-h-screen bg-[#FBF6F1] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#A67C52] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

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
            <h2 className="text-2xl font-bold text-[#2c2c2c] mb-2">Complete Your Profile</h2>
            <p className="text-[#8B7355]">Phone verified: {phoneVerified.phone}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#2c2c2c] mb-2">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8B7355] w-4 h-4" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full pl-10 pr-4 py-3 border border-[#E8D9CC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A67C52] focus:border-transparent"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2c2c2c] mb-2">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8B7355] w-4 h-4" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full pl-10 pr-4 py-3 border border-[#E8D9CC] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A67C52] focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !formData.name.trim() || !formData.email.trim()}
              className="w-full bg-gradient-to-r from-[#A67C52] to-[#8B5E3C] hover:from-[#8B5E3C] hover:to-[#5C3A21] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Back to phone login */}
          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/phone-login')}
              className="inline-flex items-center gap-2 text-[#8B7355] hover:text-[#5C3A21] transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" />
              Back to phone login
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

export default PhoneRegister;