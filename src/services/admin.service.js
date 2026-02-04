import api from './axios';
import { mockUsers, mockProviders, mockVehicles, mockBookings, mockAdminStats } from './mockData';

// Simulated delay helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const adminService = {
  // Get dashboard stats
  async getDashboardStats() {
    await delay(600);

    return { 
      data: { 
        stats: mockAdminStats 
      } 
    };
  },

  // Get all users
  async getAllUsers() {
    await delay(600);

    const allUsers = [
      ...mockUsers.map(u => ({ ...u, type: 'renter' })),
      ...mockProviders.map(p => ({ ...p, type: 'owner', user_id: p.provider_id })),
    ];

    return { 
      data: { 
        users: allUsers,
        total: allUsers.length,
      } 
    };
  },

  // Get all providers/owners
  async getAllProviders() {
    await delay(600);

    return { 
      data: { 
        providers: mockProviders,
        total: mockProviders.length,
      } 
    };
  },

  // Get user by ID
  async getUserById(userId) {
    await delay(500);

    const user = mockUsers.find(u => u.user_id === parseInt(userId));
    
    if (!user) {
      const provider = mockProviders.find(p => p.provider_id === parseInt(userId));
      if (provider) {
        return { data: { user: { ...provider, type: 'owner' } } };
      }
      
      throw {
        response: {
          status: 404,
          data: { message: 'User not found' },
        },
      };
    }

    return { data: { user: { ...user, type: 'renter' } } };
  },

  // Ban/Suspend user
  async suspendUser(userId) {
    await delay(800);

    return { 
      data: { 
        message: 'User suspended successfully' 
      } 
    };
  },

  // Activate user
  async activateUser(userId) {
    await delay(800);

    return { 
      data: { 
        message: 'User activated successfully' 
      } 
    };
  },

  // Delete user
  async deleteUser(userId) {
    await delay(800);

    return { 
      data: { 
        message: 'User deleted successfully' 
      } 
    };
  },

  // Get system analytics
  async getAnalytics(period = 'month') {
    await delay(800);

    const analytics = {
      revenue: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        data: [4500, 5200, 4800, 6100, 5900, 7200],
      },
      bookings: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        data: [120, 145, 132, 168, 155, 189],
      },
      userGrowth: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        data: [50, 65, 78, 92, 108, 125],
      },
      topLocations: [
        { name: 'New York', bookings: 456 },
        { name: 'Los Angeles', bookings: 389 },
        { name: 'Chicago', bookings: 234 },
        { name: 'Miami', bookings: 178 },
      ],
    };

    return { data: { analytics } };
  },

  // Get recent activity
  async getRecentActivity() {
    await delay(500);

    const activities = [
      { id: 1, type: 'booking', message: 'New booking created by john_renter', time: '2 minutes ago' },
      { id: 2, type: 'registration', message: 'New owner registered: Green Bikes', time: '15 minutes ago' },
      { id: 3, type: 'approval', message: 'Bike "City Racer" approved', time: '1 hour ago' },
      { id: 4, type: 'payment', message: 'Payment received: $85.00', time: '2 hours ago' },
      { id: 5, type: 'review', message: 'New 5-star review for Electric Speedster', time: '3 hours ago' },
    ];

    return { data: { activities } };
  },
};

export default adminService;
