import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bike, Eye, EyeOff, ArrowLeft, Mail, Phone, MapPin, Building, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ownerSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z.string()
    .email('Invalid email address'),
  mobile_number: z.string()
    .min(10, 'Mobile number must be at least 10 digits')
    .max(15, 'Mobile number must be less than 15 digits'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  door_number: z.string().min(1, 'Door number is required'),
  colony: z.string().optional(),
  area: z.string().min(1, 'Area is required'),
  landmark: z.string().optional(),
  city: z.string().min(1, 'City is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const RegisterOwnerPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const { registerOwner } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ownerSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await registerOwner({
        ...data,
        latitude: 40.7128,
        longitude: -74.006,
      });
      navigate('/owner/dashboard');
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = async () => {
    const isValid = await trigger(['name', 'email', 'mobile_number', 'password', 'confirmPassword']);
    if (isValid) {
      setStep(2);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Back Link */}
          <button
            onClick={() => step === 1 ? navigate('/role-select') : setStep(1)}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 1 ? 'Back' : 'Previous step'}
          </button>

          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2 font-bold text-2xl mb-8">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
              <Bike className="w-6 h-6 text-white" />
            </div>
            <span className="text-foreground">
              BikeRent<span className="text-primary">Pro</span>
            </span>
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-2">Become an Owner</h1>
          <p className="text-muted-foreground mb-6">Start earning with your bikes</p>

          {/* Step Indicator */}
          <div className="flex items-center gap-4 mb-8">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 1 ? 'bg-primary text-white' : 'bg-muted'
              }`}>
                1
              </div>
              <span className="text-sm font-medium">Account</span>
            </div>
            <div className="flex-1 h-0.5 bg-border">
              <div className={`h-full bg-primary transition-all ${step >= 2 ? 'w-full' : 'w-0'}`} />
            </div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 2 ? 'bg-primary text-white' : 'bg-muted'
              }`}>
                2
              </div>
              <span className="text-sm font-medium">Address</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {step === 1 ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Business/Full Name
                  </label>
                  <input
                    type="text"
                    {...register('name')}
                    className="input-premium"
                    placeholder="Enter your business or full name"
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    className="input-premium"
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    {...register('mobile_number')}
                    className="input-premium"
                    placeholder="+1234567890"
                  />
                  {errors.mobile_number && (
                    <p className="text-destructive text-sm mt-1">{errors.mobile_number.message}</p>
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
                      placeholder="Create a password"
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

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Confirm Password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('confirmPassword')}
                    className="input-premium"
                    placeholder="Confirm your password"
                  />
                  {errors.confirmPassword && (
                    <p className="text-destructive text-sm mt-1">{errors.confirmPassword.message}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-primary w-full py-4"
                >
                  Continue
                </button>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Door Number
                    </label>
                    <input
                      type="text"
                      {...register('door_number')}
                      className="input-premium"
                      placeholder="Door #"
                    />
                    {errors.door_number && (
                      <p className="text-destructive text-sm mt-1">{errors.door_number.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Colony/Building
                    </label>
                    <input
                      type="text"
                      {...register('colony')}
                      className="input-premium"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Area
                  </label>
                  <input
                    type="text"
                    {...register('area')}
                    className="input-premium"
                    placeholder="Enter your area"
                  />
                  {errors.area && (
                    <p className="text-destructive text-sm mt-1">{errors.area.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Landmark
                  </label>
                  <input
                    type="text"
                    {...register('landmark')}
                    className="input-premium"
                    placeholder="Near any landmark (optional)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Building className="w-4 h-4 inline mr-2" />
                    City
                  </label>
                  <input
                    type="text"
                    {...register('city')}
                    className="input-premium"
                    placeholder="Enter your city"
                  />
                  {errors.city && (
                    <p className="text-destructive text-sm mt-1">{errors.city.message}</p>
                  )}
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <input 
                    type="checkbox" 
                    required 
                    className="w-4 h-4 mt-0.5 rounded border-border text-primary focus:ring-primary" 
                  />
                  <span className="text-sm text-muted-foreground">
                    I agree to the{' '}
                    <a href="#" className="text-primary hover:underline">Terms of Service</a>
                    {' '}and{' '}
                    <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating account...
                    </div>
                  ) : (
                    'Complete Registration'
                  )}
                </button>
              </>
            )}
          </form>

          {/* Login Link */}
          <p className="text-center text-muted-foreground mt-8">
            Already have an account?{' '}
            <Link to="/login?role=owner" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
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
          <h2 className="text-4xl font-bold mb-4">Earn with Your Bikes</h2>
          <p className="text-xl text-white/80 leading-relaxed">
            List your bikes, set your prices, and watch the earnings roll in.
            We handle insurance, payments, and customer support.
          </p>

          <div className="mt-12 space-y-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                💰
              </div>
              <div className="text-left">
                <div className="font-semibold">Average $500/month</div>
                <div className="text-sm text-white/70">Per bike listed</div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                🛡️
              </div>
              <div className="text-left">
                <div className="font-semibold">Full Coverage</div>
                <div className="text-sm text-white/70">Insurance included</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterOwnerPage;
