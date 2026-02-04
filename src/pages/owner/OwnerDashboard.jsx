import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bike, Calendar, DollarSign, Star, TrendingUp, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockOwnerStats } from '../../services/mockData';

const OwnerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(mockOwnerStats);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name || 'Owner'}!</h1>
          <p className="text-muted-foreground">Here's what's happening with your bikes</p>
        </div>
        <Link to="/owner/add-bike" className="btn-primary">
          <Plus className="w-5 h-5" />
          Add New Bike
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-4">
            <Bike className="w-6 h-6 text-white" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.totalBikes}</p>
          <p className="text-muted-foreground">Total Bikes</p>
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
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <p className="text-3xl font-bold text-foreground">${stats.totalEarnings.toLocaleString()}</p>
          <p className="text-muted-foreground">Total Earnings</p>
        </div>
        <div className="stat-card">
          <div className="w-12 h-12 rounded-xl bg-violet-500 flex items-center justify-center mb-4">
            <Star className="w-6 h-6 text-white" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.averageRating}</p>
          <p className="text-muted-foreground">Average Rating</p>
        </div>
      </div>

      <div className="card-premium p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <Link to="/owner/bikes" className="p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-center">
            <Bike className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="font-medium">Manage Bikes</p>
          </Link>
          <Link to="/owner/bookings" className="p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-center">
            <Calendar className="w-8 h-8 text-success mx-auto mb-2" />
            <p className="font-medium">View Bookings</p>
          </Link>
          <Link to="/owner/earnings" className="p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-center">
            <TrendingUp className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <p className="font-medium">Earnings Report</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
