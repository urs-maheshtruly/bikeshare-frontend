import { Link } from 'react-router-dom';
import { Bike, User, Shield, ArrowRight } from 'lucide-react';

const RoleSelectPage = () => {
  const roles = [
    {
      id: 'renter',
      title: 'Rent a Bike',
      description: 'Browse and rent bikes from trusted owners. Perfect for commuters, tourists, and weekend adventurers.',
      icon: User,
      features: ['Access thousands of bikes', 'Book by hour or day', 'Fully insured rentals'],
      link: '/register/renter',
      color: 'from-sky-500 to-blue-600',
      bgColor: 'bg-sky-500',
    },
    {
      id: 'owner',
      title: 'List Your Bike',
      description: 'Turn your bike into a source of income. List it on our platform and start earning today.',
      icon: Bike,
      features: ['Earn passive income', 'Flexible availability', 'Insurance coverage'],
      link: '/register/owner',
      color: 'from-primary to-teal-600',
      bgColor: 'bg-primary',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center gap-2 font-bold text-2xl mb-8">
            <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center">
              <Bike className="w-7 h-7 text-white" />
            </div>
            <span className="text-foreground">
              BikeRent<span className="text-primary">Pro</span>
            </span>
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            How do you want to use BikeRent Pro?
          </h1>
          <p className="text-lg text-muted-foreground">
            Choose your path to get started
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {roles.map((role) => (
            <Link
              key={role.id}
              to={role.link}
              className="card-interactive p-8 group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <role.icon className="w-8 h-8 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-foreground mb-3">
                {role.title}
              </h2>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {role.description}
              </p>

              <ul className="space-y-3 mb-8">
                {role.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-foreground">
                    <div className={`w-5 h-5 rounded-full ${role.bgColor} flex items-center justify-center`}>
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className={`inline-flex items-center gap-2 font-semibold bg-gradient-to-r ${role.color} bg-clip-text text-transparent group-hover:gap-3 transition-all`}>
                Get Started
                <ArrowRight className={`w-5 h-5 ${role.bgColor === 'bg-primary' ? 'text-primary' : 'text-sky-500'}`} />
              </div>
            </Link>
          ))}
        </div>

        {/* Admin Login Link */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-2">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
          <p className="text-sm text-muted-foreground">
            <Link to="/login?role=admin" className="inline-flex items-center gap-1 hover:text-foreground transition-colors">
              <Shield className="w-4 h-4" />
              Admin access
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelectPage;
