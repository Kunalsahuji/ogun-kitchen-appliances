import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiPhone, FiUser } from 'react-icons/fi';
import { APP_LOGO, APP_NAME } from '../../constants/branding';

const LoginHub = () => {
  const navigate = useNavigate();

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
            <h2 className="text-2xl font-bold text-[#2c2c2c] mb-2">Welcome</h2>
            <p className="text-[#8B7355]">Choose how you'd like to sign in</p>
          </div>

          <div className="space-y-4 mb-6">
            <button
              onClick={() => navigate('/login')}
              className="w-full flex items-center gap-3 p-4 border border-[#E8D9CC] rounded-xl hover:bg-[#FBF6F1] transition-all duration-200"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#A67C52]/10">
                <FiMail className="w-5 h-5 text-[#A67C52]" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-[#2c2c2c]">Email & Password</div>
                <div className="text-sm text-[#8B7355]">Sign in with your email</div>
              </div>
            </button>

            <button
              onClick={() => navigate('/phone-login')}
              className="w-full flex items-center gap-3 p-4 border border-[#E8D9CC] rounded-xl hover:bg-[#FBF6F1] transition-all duration-200"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#A67C52]/10">
                <FiPhone className="w-5 h-5 text-[#A67C52]" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-[#2c2c2c]">Phone Number</div>
                <div className="text-sm text-[#8B7355]">Sign in with OTP</div>
              </div>
            </button>
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 border-t border-[#E8D9CC]" />
            <span className="text-xs text-[#8B7355]">or</span>
            <div className="flex-1 border-t border-[#E8D9CC]" />
          </div>

          <p className="text-center text-sm text-[#8B7355]">
            New customer?{' '}
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="font-semibold text-[#A67C52] hover:text-[#8B5E3C] transition-colors"
            >
              Create an account
            </button>
          </p>
        </div>

        <p className="text-center text-xs text-[#8B7355] mt-6">
          By continuing, you agree to our <span className="font-medium text-[#2c2c2c]">Terms & Conditions</span>{' '}
          and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default LoginHub;
