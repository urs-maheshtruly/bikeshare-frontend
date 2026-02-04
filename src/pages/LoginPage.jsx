import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bike, Eye, EyeOff, ArrowLeft, User, Briefcase, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required'),
  password: z.string().min(1, 'Password is required'),
});

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('RENTER');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const role = searchParams.get('role');
    if (role === 'admin') {
      setSelectedRole('ADMIN');
    } else if (role === 'owner') {
      setSelectedRole('OWNER');
    }
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const roles = [
    { id: 'RENTER', label: 'Renter', icon: User, color: 'bg-sky-500' },
    { id: 'OWNER', label: 'Owner', icon: Briefcase, color: 'bg-primary' },
    { id: 'ADMIN', label: 'Admin', icon: Shield, color: 'bg-violet-500' },
  ];

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const user = await login({
        email: data.email,
        password: data.password,
        role: selectedRole,
      });

      // Navigate based on role
      const dashboardPaths = {
        ADMIN: '/admin/dashboard',
        OWNER: '/owner/dashboard',
        RENTER: '/renter/dashboard',
      };
      navigate(dashboardPaths[user.role] || '/');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getDemoCredentials = () => {
    switch (selectedRole) {
      case 'ADMIN':
        return { email: 'admin@bikerent.com', password: 'admin123' };
      case 'OWNER':
        return { email: 'citybikes@email.com', password: 'password123' };
      case 'RENTER':
        return { email: 'john_renter', password: 'password123' };
      default:
        return { email: '', password: '' };
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Back Link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2 font-bold text-2xl mb-8">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
              <Bike className="w-6 h-6 text-white" />
            </div>
            <span className="text-foreground">
              BikeRent<span className="text-primary">Pro</span>
            </span>
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back</h1>
          <p className="text-muted-foreground mb-8">Sign in to your account</p>

          {/* Role Selector */}
          <div className="flex gap-2 mb-6">
            {roles.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 transition-all ${
                  selectedRole === role.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className={`w-6 h-6 rounded-md ${role.color} flex items-center justify-center`}>
                  <role.icon className="w-4 h-4 text-white" />
                </div>
                <span className={`text-sm font-medium ${selectedRole === role.id ? 'text-primary' : 'text-muted-foreground'}`}>
                  {role.label}
                </span>
              </button>
            ))}
          </div>

          {/* Demo Credentials Banner */}
          <div className="bg-muted/50 rounded-lg p-4 mb-6">
            <p className="text-sm text-muted-foreground mb-1">Demo credentials for {selectedRole.toLowerCase()}:</p>
            <p className="text-sm font-mono text-foreground">
              {getDemoCredentials().email} / {getDemoCredentials().password}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {selectedRole === 'OWNER' ? 'Email' : 'Email / Username'}
              </label>
              <input
                type="text"
                {...register('email')}
                className="input-premium"
                placeholder={selectedRole === 'OWNER' ? 'Enter your email' : 'Enter email or username'}
              />
              {errors.email && (
                <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  className="input-premium pr-12"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-destructive text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
              <a href="#" className="text-sm text-primary hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Register Link */}
          {selectedRole !== 'ADMIN' && (
            <p className="text-center text-muted-foreground mt-8">
              Don't have an account?{' '}
              <Link
                to={selectedRole === 'OWNER' ? '/register/owner' : '/register/renter'}
                className="text-primary font-medium hover:underline"
              >
                Sign up
              </Link>
            </p>
          )}
        </div>
      </div>

      {/* Right Panel - Decorative */}
      <div className="hidden lg:flex flex-1 gradient-hero items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center text-white max-w-md">
          <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-8 animate-float">
            <Bike className="w-14 h-14" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Start Your Journey</h2>
          <p className="text-xl text-white/80 leading-relaxed">
            Join the BikeRent Pro community and discover the freedom of cycling. 
            Whether you're renting or earning, we've got you covered.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
