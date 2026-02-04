import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bike, Calendar, Heart, MapPin, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockRenterStats, mockBookings } from '../../services/mockData';

const RenterDashboard = () => {
  const { user } = useAuth();
  const stats = mockRenterStats;
  const recentBookings = mockBookings.slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.username || 'Rider'}!</h1>
        <p className="text-muted-foreground">Ready for your next adventure?</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="w-12 h-12 rounded-xl bg-info flex items-center justify-center mb-4">
            <Bike className="w-6 h-6 text-white" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.totalRentals}</p>
          <p className="text-muted-foreground">Total Rentals</p>
        </div>
        <div className="stat-card">
          <div className="w-12 h-12 rounded-xl bg-success flex items-center justify-center mb-4">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.activeRentals}</p>
          <p className="text-muted-foreground">Active Rentals</p>
        </div>
        <div className="stat-card">
          <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <p className="text-3xl font-bold text-foreground">${stats.totalSpent}</p>
          <p className="text-muted-foreground">Total Spent</p>
        </div>
        <div className="stat-card">
          <div className="w-12 h-12 rounded-xl bg-rose-500 flex items-center justify-center mb-4">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.upcomingBookings}</p>
          <p className="text-muted-foreground">Upcoming</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-premium p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Bookings</h3>
            <Link to="/renter/bookings" className="text-sm text-primary hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {recentBookings.map((booking) => (
              <div key={booking.booking_id} className="flex items-center gap-4 p-3 bg-muted/50 rounded-xl">
                <img src={booking.vehicle_image} alt="" className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{booking.vehicle_name}</p>
                  <p className="text-sm text-muted-foreground">{booking.provider_name}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  booking.status === 'completed' ? 'badge-success' :
                  booking.status === 'active' ? 'badge-info' : 'badge-warning'
                }`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-premium p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/bikes" className="p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-center">
              <Bike className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium">Find a Bike</p>
            </Link>
            <Link to="/renter/bookings" className="p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-center">
              <Calendar className="w-8 h-8 text-success mx-auto mb-2" />
              <p className="font-medium">My Bookings</p>
            </Link>
            <Link to="/renter/favorites" className="p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-center">
              <Heart className="w-8 h-8 text-rose-500 mx-auto mb-2" />
              <p className="font-medium">Favorites</p>
            </Link>
            <Link to="/renter/nearby" className="p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-center">
              <MapPin className="w-8 h-8 text-amber-500 mx-auto mb-2" />
              <p className="font-medium">Nearby</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenterDashboard;
