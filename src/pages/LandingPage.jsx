import { Link } from 'react-router-dom';
import { 
  Bike, 
  ArrowRight, 
  Shield, 
  Clock, 
  MapPin, 
  Star, 
  Users, 
  Zap,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: Bike,
      title: 'Wide Selection',
      description: 'Choose from hundreds of bikes - from city cruisers to mountain bikes and e-bikes.',
    },
    {
      icon: Shield,
      title: 'Fully Insured',
      description: 'Every rental is covered with comprehensive insurance for peace of mind.',
    },
    {
      icon: Clock,
      title: 'Flexible Rentals',
      description: 'Rent by the hour or by the day. Pick up and drop off at your convenience.',
    },
    {
      icon: MapPin,
      title: 'Everywhere',
      description: 'Available in multiple cities with convenient pickup locations.',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Happy Riders' },
    { value: '500+', label: 'Bikes Available' },
    { value: '50+', label: 'Cities' },
    { value: '4.9', label: 'Average Rating' },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Regular Rider',
      content: 'BikeRent Pro made my vacation perfect. Found an amazing electric bike in minutes!',
      rating: 5,
      avatar: 'S',
    },
    {
      name: 'James K.',
      role: 'Bike Owner',
      content: 'I earn extra income listing my bikes. The platform handles everything seamlessly.',
      rating: 5,
      avatar: 'J',
    },
    {
      name: 'Emily R.',
      role: 'Daily Commuter',
      content: 'Replaced my car with bike rentals. Saving money and staying fit!',
      rating: 5,
      avatar: 'E',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 gradient-hero" />
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-fade-in-up">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">The #1 Bike Rental Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Rent Your Perfect
              <br />
              <span className="text-accent">Ride Today</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Discover thousands of bikes near you. From quick city rides to weekend adventures.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Link to="/bikes" className="btn-hero group">
                Browse Bikes
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/role-select" className="btn-hero-outline">
                List Your Bike
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-white/20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose BikeRent Pro?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We make bike rental simple, safe, and enjoyable for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 stagger-children">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-interactive p-8 text-center group"
              >
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-glow">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Three simple steps to get riding
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { step: '01', title: 'Search', desc: 'Find bikes near you by location, type, or price.' },
              { step: '02', title: 'Book', desc: 'Choose your dates and complete the booking in seconds.' },
              { step: '03', title: 'Ride', desc: 'Pick up your bike and enjoy your adventure!' },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="card-premium p-8 text-center relative z-10">
                  <div className="text-6xl font-bold text-primary/20 mb-4">{item.step}</div>
                  <h3 className="text-2xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 z-20">
                    <ChevronRight className="w-8 h-8 text-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Loved by Riders
            </h2>
            <p className="text-xl text-muted-foreground">
              See what our community is saying
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-premium p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Riding?
            </h2>
            <p className="text-xl text-white/80 mb-10">
              Join thousands of riders and bike owners on the platform they trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/bikes" className="btn-hero group">
                Find a Bike Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/role-select" className="btn-hero-outline">
                Become an Owner
              </Link>
            </div>

            <div className="flex items-center justify-center gap-8 mt-12 text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                <span>Free to sign up</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                <span>No hidden fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
