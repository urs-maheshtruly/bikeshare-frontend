import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Bike, 
  Calendar, 
  DollarSign, 
  TrendingUp,
  Clock,
  FileCheck,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

import adminService from '../../services/admin.service';

const StatCard = ({ title, value, change, icon: Icon, iconBg, trend }) => (
  <div className="stat-card">
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      {change && (
        <div className={`flex items-center gap-1 text-sm font-medium ${
          trend === 'up' ? 'text-success' : 'text-destructive'
        }`}>
          {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {change}%
        </div>
      )}
    </div>
    <p className="text-3xl font-bold text-foreground mb-1">{value}</p>
    <p className="text-muted-foreground text-sm">{title}</p>
  </div>
);

const ActivityItem = ({ activity }) => {
  const getTypeStyles = (type) => {
    switch (type) {
      case 'booking': return 'bg-info/10 text-info';
      case 'registration': return 'bg-success/10 text-success';
      case 'approval': return 'bg-primary/10 text-primary';
      case 'payment': return 'bg-amber-100 text-amber-700';
      case 'review': return 'bg-violet-100 text-violet-700';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="flex items-center gap-4 py-3 border-b border-border last:border-0">
      <div className={`w-2 h-2 rounded-full ${getTypeStyles(activity.type).replace('bg-', 'bg-').split(' ')[0].replace('/10', '')}`} />
      <div className="flex-1">
        <p className="text-sm text-foreground">{activity.message}</p>
        <p className="text-xs text-muted-foreground">{activity.time}</p>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, activityRes] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getRecentActivity(),
      ]);
      setStats(statsRes.data.stats);
      setActivities(activityRes.data.activities);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="stat-card">
              <div className="h-12 w-12 skeleton rounded-xl mb-4" />
              <div className="h-8 skeleton w-1/2 mb-2" />
              <div className="h-4 skeleton w-3/4" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers?.toLocaleString() || '0'}
          change={8.5}
          trend="up"
          icon={Users}
          iconBg="bg-info"
        />
        <StatCard
          title="Total Bikes"
          value={stats?.totalBikes?.toLocaleString() || '0'}
          change={12.3}
          trend="up"
          icon={Bike}
          iconBg="bg-primary"
        />
        <StatCard
          title="Total Bookings"
          value={stats?.totalBookings?.toLocaleString() || '0'}
          change={15.2}
          trend="up"
          icon={Calendar}
          iconBg="bg-success"
        />
        <StatCard
          title="Total Revenue"
          value={`$${stats?.totalRevenue?.toLocaleString() || '0'}`}
          change={stats?.monthlyGrowth || 0}
          trend="up"
          icon={DollarSign}
          iconBg="bg-amber-500"
        />
      </div>

      {/* Second Row Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard
          title="Active Rentals"
          value={stats?.activeRentals || '0'}
          icon={Clock}
          iconBg="bg-violet-500"
        />
        <StatCard
          title="Pending Approvals"
          value={stats?.pendingApprovals || '0'}
          icon={FileCheck}
          iconBg="bg-orange-500"
        />
        <StatCard
          title="Total Providers"
          value={stats?.totalProviders || '0'}
          change={5.8}
          trend="up"
          icon={TrendingUp}
          iconBg="bg-rose-500"
        />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 card-premium p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
            <Link to="/admin/analytics" className="text-sm text-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-1">
            {activities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card-premium p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/admin/pending-bikes"
              className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Pending Approvals</p>
                <p className="text-sm text-muted-foreground">{stats?.pendingApprovals} bikes waiting</p>
              </div>
            </Link>
            <Link
              to="/admin/users"
              className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-info flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Manage Users</p>
                <p className="text-sm text-muted-foreground">View all users</p>
              </div>
            </Link>
            <Link
              to="/admin/bikes"
              className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Bike className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">All Bikes</p>
                <p className="text-sm text-muted-foreground">Manage bike listings</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
