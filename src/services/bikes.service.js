import api from './axios';
import { mockVehicles, mockPendingVehicles } from './mockData';

// Simulated delay helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const bikesService = {
  // Get all available bikes (public)
  async getAllBikes(filters = {}) {
    await delay(600);

    let bikes = [...mockVehicles];

    // Apply filters
    if (filters.city) {
      bikes = bikes.filter(b => b.city.toLowerCase().includes(filters.city.toLowerCase()));
    }

    if (filters.minPrice) {
      bikes = bikes.filter(b => b.price_per_hour >= parseFloat(filters.minPrice));
    }

    if (filters.maxPrice) {
      bikes = bikes.filter(b => b.price_per_hour <= parseFloat(filters.maxPrice));
    }

    if (filters.status === 'available') {
      bikes = bikes.filter(b => b.status === 'available');
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      bikes = bikes.filter(b => 
        b.vehicle_name.toLowerCase().includes(searchLower) ||
        b.description.toLowerCase().includes(searchLower) ||
        b.city.toLowerCase().includes(searchLower)
      );
    }

    // Sort
    if (filters.sortBy === 'price_low') {
      bikes.sort((a, b) => a.price_per_hour - b.price_per_hour);
    } else if (filters.sortBy === 'price_high') {
      bikes.sort((a, b) => b.price_per_hour - a.price_per_hour);
    } else if (filters.sortBy === 'rating') {
      bikes.sort((a, b) => b.rating - a.rating);
    }

    return { 
      data: { 
        bikes, 
        total: bikes.length,
        page: 1,
        limit: 20,
      } 
    };
  },

  // Get bike by ID
  async getBikeById(vehicleId) {
    await delay(500);

    const bike = mockVehicles.find(b => b.vehicle_id === vehicleId);

    if (!bike) {
      throw {
        response: {
          status: 404,
          data: { message: 'Bike not found' },
        },
      };
    }

    return { data: { bike } };
  },

  // Get owner's bikes
  async getOwnerBikes(providerId) {
    await delay(600);

    const bikes = mockVehicles.filter(b => b.provider_id === parseInt(providerId));
    
    return { 
      data: { 
        bikes,
        total: bikes.length,
      } 
    };
  },

  // Add new bike (owner)
  async addBike(bikeData) {
    await delay(1000);

    const newBike = {
      vehicle_id: `VH${String(mockVehicles.length + 1).padStart(3, '0')}`,
      ...bikeData,
      status: 'pending',
      rating: 0,
      total_bookings: 0,
      created_at: new Date().toISOString(),
    };

    return { 
      data: { 
        bike: newBike, 
        message: 'Bike submitted for approval' 
      } 
    };
  },

  // Update bike (owner)
  async updateBike(vehicleId, bikeData) {
    await delay(800);

    const bikeIndex = mockVehicles.findIndex(b => b.vehicle_id === vehicleId);

    if (bikeIndex === -1) {
      throw {
        response: {
          status: 404,
          data: { message: 'Bike not found' },
        },
      };
    }

    const updatedBike = { ...mockVehicles[bikeIndex], ...bikeData };

    return { 
      data: { 
        bike: updatedBike, 
        message: 'Bike updated successfully' 
      } 
    };
  },

  // Delete bike (owner)
  async deleteBike(vehicleId) {
    await delay(600);

    const bikeIndex = mockVehicles.findIndex(b => b.vehicle_id === vehicleId);

    if (bikeIndex === -1) {
      throw {
        response: {
          status: 404,
          data: { message: 'Bike not found' },
        },
      };
    }

    return { 
      data: { 
        message: 'Bike deleted successfully' 
      } 
    };
  },

  // Get pending bikes (admin)
  async getPendingBikes() {
    await delay(600);

    return { 
      data: { 
        bikes: mockPendingVehicles,
        total: mockPendingVehicles.length,
      } 
    };
  },

  // Approve bike (admin)
  async approveBike(vehicleId) {
    await delay(800);

    return { 
      data: { 
        message: 'Bike approved successfully' 
      } 
    };
  },

  // Reject bike (admin)
  async rejectBike(vehicleId, reason) {
    await delay(800);

    return { 
      data: { 
        message: 'Bike rejected' 
      } 
    };
  },

  // Get all bikes for admin
  async getAdminBikes() {
    await delay(600);

    return { 
      data: { 
        bikes: mockVehicles,
        pendingBikes: mockPendingVehicles,
        total: mockVehicles.length + mockPendingVehicles.length,
      } 
    };
  },
};

export default bikesService;
