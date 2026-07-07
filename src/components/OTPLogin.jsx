import { useState } from 'react';
import { Mail, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import { validators } from '@utils/validators';
import { authService } from '@services/authService';
import { useAuth } from '@hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

export const OTPLogin = ({ onSuccess }) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState('phone'); // phone, otp, role
  const [phone, setPhone] = useState('');
  const [useEmail, setUseEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [selectedRole, setSelectedRole] = useState('donor');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [otpToken, setOtpToken] = useState('');
  const [message, setMessage] = useState('');

  const ROLES = [
    { id: 'donor', label: 'Donor', description: 'Help by donating' },
    { id: 'ngo', label: 'NGO', description: 'Manage programs' },
    { id: 'volunteer', label: 'Volunteer', description: 'Provide support' },
    { id: 'admin', label: 'Admin', description: 'Platform admin' },
  ];

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    // If using email mode, request OTP to be sent to the email address
    if (useEmail) {
      if (!validators.isValidEmail(email)) {
        setError('Please enter a valid email address');
        return;
      }

      setLoading(true);
      try {
        const response = await authService.sendOTP(email);
        setOtpToken(response.otp_token);
        setMessage('OTP sent to your email. Check your inbox.');
        setStep('otp');
      } catch (err) {
        setError(err.response?.data?.detail || err.message || 'Failed to send OTP to email.');
      } finally {
        setLoading(false);
      }

      return;
    }

    if (!validators.isValidPhone(phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.sendOTP(phone);
      setOtpToken(response.otp_token);
      setMessage('OTP sent successfully! Check your SMS.');
      setStep('otp');
    } catch (err) {
      // Offer a fallback: suggest using email login in dev
      setError(err.response?.data?.detail || err.message || 'Failed to send OTP. Try email login.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!validators.isValidOTP(otp)) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.verifyOTP(otpToken, otp, selectedRole);
      login({ phone }, response.access_token, selectedRole);
      setMessage('Login successful!');
      
      setTimeout(() => {
        if (onSuccess) onSuccess();
        navigate(selectedRole === 'admin' ? '/admin' : '/');
      }, 1000);
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 1: Phone Input
  if (step === 'phone') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-poppins font-bold text-text mb-2">Welcome Back</h2>
          <p className="text-text-light">Enter your phone number to continue</p>
        </div>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {message && (
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-sm text-green-800">{message}</p>
          </div>
        )}

        <form onSubmit={handleSendOTP} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">{useEmail ? 'Email Address' : 'Phone Number'}</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-light" />
                {!useEmail ? (
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                ) : (
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                )}
            </div>
            <p className="text-xs text-text-light mt-1">
              {useEmail ? 'Enter your email address' : 'Enter your 10-digit mobile number'}
            </p>
          </div>

            <div className="flex items-center gap-2">
              <input id="useEmail" type="checkbox" checked={useEmail} onChange={() => setUseEmail((v) => !v)} />
              <label htmlFor="useEmail" className="text-sm text-text-light">Use email instead</label>
            </div>

          <button
            type="submit"
            disabled={loading || (!useEmail && phone.length !== 10) || (useEmail && !email)}
            className="w-full py-3 bg-gradient-to-r from-primary to-primary-700 text-white rounded-lg font-medium hover:shadow-subtle disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? (useEmail ? 'Logging in...' : 'Sending OTP...') : useEmail ? 'Login with Email (dev)' : 'Send OTP'}
          </button>
        </form>
      </div>
    );
  }

  // Step 2: OTP Verification
  if (step === 'otp') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-poppins font-bold text-text mb-2">Verify OTP</h2>
          <p className="text-text-light">Enter the 6-digit code sent to {phone}</p>
        </div>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <form onSubmit={handleVerifyOTP} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">One-Time Password</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength="6"
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-center text-2xl font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-text mb-3">Choose Your Role</label>
            <div className="grid grid-cols-2 gap-2">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={clsx(
                    'p-3 rounded-lg border-2 text-center transition-all',
                    selectedRole === role.id
                      ? 'border-primary bg-primary/10'
                      : 'border-neutral-200 hover:border-primary'
                  )}
                >
                  <p className="font-medium text-sm">{role.label}</p>
                  <p className="text-xs text-text-light">{role.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setStep('phone');
                setOtp('');
                setError('');
              }}
              className="flex-1 py-3 border border-neutral-300 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="flex-1 py-3 bg-gradient-to-r from-primary to-primary-700 text-white rounded-lg font-medium hover:shadow-subtle disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? 'Verifying...' : 'Verify & Login'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleSendOTP}
            className="w-full text-sm text-primary hover:text-primary-700 transition-colors"
            disabled={loading}
          >
            Didn't receive OTP? Resend
          </button>
        </form>
      </div>
    );
  }

  return null;
};

export default OTPLogin;
