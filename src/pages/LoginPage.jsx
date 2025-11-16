import { OTPLogin } from '@components/OTPLogin';
import { useAuth } from '@hooks/useAuth';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const { isAuthenticated, role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(role === 'admin' ? '/admin' : '/');
    }
  }, [isAuthenticated, role, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-poppins font-bold text-2xl">E</span>
          </div>
          <h1 className="text-3xl font-poppins font-bold text-primary mb-2">Elders Helping</h1>
          <p className="text-text-light">Community care platform for elderly support</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-subtle p-8 border border-neutral-200">
          <OTPLogin />
        </div>

        {/* Footer Text */}
        <div className="mt-6 text-center text-sm text-text-light">
          <p>By continuing, you agree to our</p>
          <div className="mt-1 space-x-2">
            <a href="#" className="text-primary hover:underline">Terms of Service</a>
            <span>and</span>
            <a href="#" className="text-primary hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
