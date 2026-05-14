import { useState } from 'react';
import { Activity, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

interface LoginScreenProps {
  onLogin: (asGuest?: boolean) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email || !email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!password || password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (validate()) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        onLogin();
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center mb-10"
        >
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shadow-glow mb-4">
            <Activity size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-[#0F172A]">FitTrack</h1>
          <p className="text-sm text-[#64748B] mt-1">Your Fitness Journey, Simplified</p>
        </motion.div>

        {/* Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="space-y-4"
        >
          {/* Email */}
          <div>
            <div className={`relative flex items-center bg-[#F8FAFC] border-2 rounded-xl transition-all duration-200 ${
              errors.email ? 'border-[#FB7185] bg-[#FFF1F2]' : 'border-[#E2E8F0] focus-within:border-[#14B8A6] focus-within:shadow-glow'
            }`}>
              <Mail size={20} className="absolute left-4 text-[#94A3B8]" />
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: undefined })); }}
                placeholder="Email address"
                className="w-full h-14 pl-12 pr-4 bg-transparent text-[#0F172A] placeholder-[#94A3B8] outline-none text-base"
              />
            </div>
            {errors.email && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-[#FB7185] mt-1 ml-1">
                {errors.email}
              </motion.p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className={`relative flex items-center bg-[#F8FAFC] border-2 rounded-xl transition-all duration-200 ${
              errors.password ? 'border-[#FB7185] bg-[#FFF1F2]' : 'border-[#E2E8F0] focus-within:border-[#14B8A6] focus-within:shadow-glow'
            }`}>
              <Lock size={20} className="absolute left-4 text-[#94A3B8]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: undefined })); }}
                placeholder="Password"
                className="w-full h-14 pl-12 pr-12 bg-transparent text-[#0F172A] placeholder-[#94A3B8] outline-none text-base"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-[#94A3B8] hover:text-[#64748B]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-[#FB7185] mt-1 ml-1">
                {errors.password}
              </motion.p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button className="text-sm text-[#14B8A6] font-medium hover:underline">
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full h-14 gradient-primary text-white font-semibold text-base rounded-xl shadow-md hover:shadow-lg transition-shadow disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : 'Log In'}
          </motion.button>
        </motion.div>

        {/* Divider */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 my-6"
        >
          <div className="flex-1 h-px bg-[#E2E8F0]" />
          <span className="text-xs text-[#94A3B8] font-medium">or</span>
          <div className="flex-1 h-px bg-[#E2E8F0]" />
        </motion.div>

        {/* Guest Option */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <button
            onClick={() => onLogin(true)}
            className="text-sm text-[#14B8A6] font-semibold hover:underline"
          >
            Continue as Guest
          </button>
          <p className="text-xs text-[#94A3B8] mt-1">Explore the app without an account</p>
        </motion.div>

        {/* Sign Up */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-[#64748B] mt-8"
        >
          Don't have an account?{' '}
          <button className="text-[#14B8A6] font-semibold hover:underline">Sign Up</button>
        </motion.p>
      </div>
    </div>
  );
}
