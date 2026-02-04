import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Star, 
  Clock, 
  Calendar,
  Shield,
  User,
  Phone,
  CheckCircle2,
  ChevronRight,
  Bike
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';
import bikesService from '../services/bikes.service';
import bookingsService from '../services/bookings.service';
import { useAuth } from '../context/AuthContext';

const bookingSchema = z.object({
  start_date: z.string().min(1, 'Start date is required'),
  start_time: z.string().min(1, 'Start time is required'),
  end_date: z.string().min(1, 'End date is required'),
  end_time: z.string().min(1, 'End time is required'),
  rental_type: z.enum(['hourly', 'daily']),
});

const BikeDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      rental_type: 'hourly',
      start_date: dayjs().format('YYYY-MM-DD'),
      end_date: dayjs().format('YYYY-MM-DD'),
      start_time: '09:00',
      end_time: '17:00',
    },
  });

  const watchedValues = watch();

  useEffect(() => {
    fetchBike();
  }, [id]);

  const fetchBike = async () => {
    setLoading(true);
    try {
      const response = await bikesService.getBikeById(id);
      setBike(response.data.bike);
    } catch (error) {
      console.error('Failed to fetch bike:', error);
      toast.error('Bike not found');
      navigate('/bikes');
    } finally {
      setLoading(false);
    }
  };

  const calculatePrice = () => {
    if (!bike || !watchedValues.start_date || !watchedValues.end_date) return 0;

    const startDateTime = dayjs(`${watchedValues.start_date}T${watchedValues.start_time}`);
    const endDateTime = dayjs(`${watchedValues.end_date}T${watchedValues.end_time}`);
    
    if (!endDateTime.isAfter(startDateTime)) return 0;

    const hours = endDateTime.diff(startDateTime, 'hour', true);
    const days = Math.ceil(hours / 24);

    if (watchedValues.rental_type === 'hourly') {
      return (Math.ceil(hours) * bike.price_per_hour).toFixed(2);
    } else {
      return (days * bike.price_per_day).toFixed(2);
    }
  };

  const onSubmit = async (data) => {
    if (!isAuthenticated) {
      toast.error('Please login to book a bike');
      navigate('/login');
      return;
    }

    if (user?.role !== 'RENTER') {
      toast.error('Only renters can book bikes');
      return;
    }

    setBooking(true);
    try {
      await bookingsService.createBooking({
        vehicle_id: bike.vehicle_id,
        start_date: `${data.start_date}T${data.start_time}:00Z`,
        end_date: `${data.end_date}T${data.end_time}:00Z`,
        rental_type: data.rental_type,
      });
      toast.success('Booking confirmed!');
      navigate('/renter/bookings');
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="aspect-[4/3] skeleton rounded-2xl" />
            <div className="space-y-4">
              <div className="h-8 skeleton w-3/4" />
              <div className="h-4 skeleton w-full" />
              <div className="h-4 skeleton w-2/3" />
              <div className="h-64 skeleton rounded-xl mt-8" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!bike) return null;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to bikes
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted mb-4">
              <img
                src={bike.vehicle_image}
                alt={bike.vehicle_name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-muted opacity-50">
                  <img
                    src={bike.vehicle_image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold mb-3 ${
                  bike.status === 'available' ? 'badge-success' : 'badge-warning'
                }`}>
                  {bike.status === 'available' ? 'Available' : 'Currently Rented'}
                </div>
                <h1 className="text-3xl font-bold text-foreground">{bike.vehicle_name}</h1>
              </div>
              <div className="flex items-center gap-1 bg-amber-50 px-3 py-2 rounded-lg">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="font-bold text-amber-700">{bike.rating}</span>
                <span className="text-amber-600 text-sm">({bike.total_bookings} trips)</span>
              </div>
            </div>

            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              {bike.description}
            </p>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground">{bike.location}, {bike.city}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Model Year</p>
                  <p className="font-medium text-foreground">{bike.model_year}</p>
                </div>
              </div>
            </div>

            {/* Owner Info */}
            <div className="card-premium p-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{bike.provider_name}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Verified Owner
                  </div>
                </div>
                <button className="btn-secondary text-sm">
                  <Phone className="w-4 h-4" />
                  Contact
                </button>
              </div>
            </div>

            {/* Pricing */}
            <div className="card-premium p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Pricing</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-xl">
                  <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-3xl font-bold text-foreground">${bike.price_per_hour}</p>
                  <p className="text-muted-foreground">per hour</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-xl">
                  <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-3xl font-bold text-foreground">${bike.price_per_day}</p>
                  <p className="text-muted-foreground">per day</p>
                </div>
              </div>
            </div>

            {/* Book Now */}
            {bike.status === 'available' ? (
              showBookingForm ? (
                <form onSubmit={handleSubmit(onSubmit)} className="card-premium p-6">
                  <h3 className="font-semibold text-foreground mb-4">Book This Bike</h3>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-foreground mb-2">Rental Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      <label className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        watchedValues.rental_type === 'hourly' 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:border-primary/50'
                      }`}>
                        <input type="radio" value="hourly" {...register('rental_type')} className="hidden" />
                        <Clock className="w-4 h-4" />
                        Hourly
                      </label>
                      <label className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        watchedValues.rental_type === 'daily' 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:border-primary/50'
                      }`}>
                        <input type="radio" value="daily" {...register('rental_type')} className="hidden" />
                        <Calendar className="w-4 h-4" />
                        Daily
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Start Date</label>
                      <input type="date" {...register('start_date')} className="input-premium" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Start Time</label>
                      <input type="time" {...register('start_time')} className="input-premium" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">End Date</label>
                      <input type="date" {...register('end_date')} className="input-premium" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">End Time</label>
                      <input type="time" {...register('end_time')} className="input-premium" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl mb-6">
                    <span className="font-medium text-foreground">Total Price</span>
                    <span className="text-2xl font-bold text-primary">${calculatePrice()}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={booking}
                    className="btn-primary w-full py-4 disabled:opacity-50"
                  >
                    {booking ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </div>
                    ) : (
                      <>
                        Confirm Booking
                        <ChevronRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="btn-primary w-full py-4"
                >
                  <Bike className="w-5 h-5" />
                  Book Now
                  <ChevronRight className="w-5 h-5" />
                </button>
              )
            ) : (
              <div className="card-premium p-6 text-center">
                <p className="text-muted-foreground">This bike is currently rented.</p>
                <Link to="/bikes" className="btn-secondary mt-4 inline-flex">
                  Browse Other Bikes
                </Link>
              </div>
            )}

            {/* Features */}
            <div className="mt-6 p-4 bg-muted/30 rounded-xl">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-success" />
                All rentals include insurance coverage
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeDetailsPage;
