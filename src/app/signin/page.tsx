'use client';

import { useState, Suspense, useEffect } from 'react';
import { Eye, EyeOff, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/hooks/auth';
import useGoogleAuth from '@/lib/hooks/auth/useGoogleAuth';

function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const { login, signup, isLoading, isAuthenticated } = useAuth();
  const { initiateGoogleLoginPopup, isLoading: isGoogleLoading } = useGoogleAuth();
  const [isSignUp, setIsSignUp] = useState(searchParams?.get('mode') === 'signup' || false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    username: '',
    confirmPassword: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if user is already authenticated and redirect to dashboard
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/connect');
    }
  }, [isLoading, isAuthenticated, router]);

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: '#6cb8ff' }}>
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-white animate-spin mx-auto mb-4" />
          <p className="text-white text-lg font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render form if already authenticated (redirect will happen)
  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: '#6cb8ff' }}>
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-white animate-spin mx-auto mb-4" />
          <p className="text-white text-lg font-medium">Redirecting...</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    
    try {
      if (isSignUp) {
        // Validate signup form
        if (!formData.name || !formData.email || !formData.username || !formData.password) {
          setError('Please fill in all fields');
          setIsSubmitting(false);
          return;
        }
        
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setIsSubmitting(false);
          return;
        }
        
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters');
          setIsSubmitting(false);
          return;
        }
        
        // Call signup API
        await signup({
          email: formData.email,
          username: formData.username,
          full_name: formData.name,
          password: formData.password,
        });
        
        // After successful signup, automatically log in
        await login({
          email: formData.email,
          password: formData.password,
        });
        
        // Redirect to connect page
        router.push('/connect');
      } else {
        // Validate login form
        if (!formData.email || !formData.password) {
          setError('Please fill in all fields');
          setIsSubmitting(false);
          return;
        }
        
        // Call login API
        await login({
          email: formData.email,
          password: formData.password,
        });
        
        // Redirect to connect page
        router.push('/connect');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred. Please try again.';
      setError(errorMessage);
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null);
  };

  const handleGoogleLogin = async () => {
    setError(null);
    try {
      await initiateGoogleLoginPopup();
      // Success is handled by the popup callback which redirects to /connect
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Google authentication failed';
      setError(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: '#6cb8ff' }}>
      <div className="w-full max-w-md">
        {/* Back Button */}
        <div className="text-center mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-2xl font-bold text-white">Postsiva Platform</span>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/30">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              {isSignUp ? 'Create Your Account' : 'Welcome Back'}
            </h1>
            <p className="text-white/90 text-sm">
              {isSignUp 
                ? 'Sign up to start connecting your social media accounts' 
                : 'Sign in to your account to continue'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full h-12 bg-white/30 backdrop-blur-sm border border-white/40 rounded-lg px-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/60 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    className="w-full h-12 bg-white/30 backdrop-blur-sm border border-white/40 rounded-lg px-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/60 transition"
                    required
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full h-12 bg-white/30 backdrop-blur-sm border border-white/40 rounded-lg px-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/60 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full h-12 bg-white/30 backdrop-blur-sm border border-white/40 rounded-lg px-4 pr-12 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/60 transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full h-12 bg-white/30 backdrop-blur-sm border border-white/40 rounded-lg px-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/60 transition"
                  required
                />
              </div>
            )}

            {!isSignUp && (
              <div className="flex items-center justify-end">
                <Link href="#" className="text-sm text-white hover:text-white/80 transition">
                  Forgot password?
                </Link>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 backdrop-blur-sm border rounded-lg" style={{ backgroundColor: '#01a6f5' + '33', borderColor: '#01a6f5' + '66' }}>
                <p className="text-sm text-white font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || isLoading}
              className="w-full h-12 text-white rounded-lg font-semibold text-base transition-all shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{ backgroundColor: '#01a6f5' }}
            >
              {(isSubmitting || isLoading) && <Loader2 className="h-5 w-5 animate-spin" />}
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/30"></div>
            <span className="text-sm text-white">OR</span>
            <div className="flex-1 h-px bg-white/30"></div>
          </div>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            disabled={isGoogleLoading || isSubmitting}
            className="w-full h-12 bg-white/90 backdrop-blur-sm border border-white/50 rounded-lg text-gray-900 font-medium hover:bg-white transition flex items-center justify-center gap-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGoogleLoading && <Loader2 className="h-5 w-5 animate-spin" />}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>


          {/* Toggle Sign Up/Sign In */}
          <div className="mt-6 text-center">
            <p className="text-white">
              {isSignUp ? "Don't have an account? " : "Don't have an account? "}
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError(null);
                }}
                className="text-white font-semibold hover:text-gray-300 underline"
              >
                {isSignUp ? 'Sign In' : 'Sign up'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: '#6cb8ff' }}>
        <div className="text-white text-lg">Loading...</div>
      </div>
    }>
      <SignInForm />
    </Suspense>
  );
}

