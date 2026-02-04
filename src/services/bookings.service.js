import api from './axios';
import { mockBookings, mockVehicles } from './mockData';

// Simulated delay helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const bookingsService = {
  // Create new booking (renter)
  async createBooking(bookingData) {
    await delay(1000);

    const { vehicle_id, start_date, end_date, rental_type } = bookingData;

    // Find the bike
    const bike = mockVehicles.find(b => b.vehicle_id === vehicle_id);

    if (!bike) {
      throw {
        response: {
          status: 404,
          data: { message: 'Bike not found' },
        },
      };
    }

    if (bike.status !== 'available') {
      throw {
        response: {
          status: 400,
          data: { message: 'Bike is not available for booking' },
        },
      };
    }

    // Calculate price
    const startDateTime = new Date(start_date);
    const endDateTime = new Date(end_date);
    const hours = Math.ceil((endDateTime - startDateTime) / (1000 * 60 * 60));
    const days = Math.ceil(hours / 24);

    let total_price;
    if (rental_type === 'hourly') {
      total_price = hours * bike.price_per_hour;
    } else {
      total_price = days * bike.price_per_day;
    }

    const newBooking = {
      booking_id: mockBookings.length + 1,
      vehicle_id,
      vehicle_name: bike.vehicle_name,
      vehicle_image: bike.vehicle_image,
      provider_id: bike.provider_id,
      provider_name: bike.provider_name,
      start_date,
      end_date,
      total_price,
      status: 'upcoming',
      created_at: new Date().toISOString(),
    };

    return { 
      data: { 
        booking: newBooking, 
        message: 'Booking created successfully' 
      } 
    };
  },

  // Get renter's bookings
  async getRenterBookings(userId) {
    await delay(600);

    const bookings = mockBookings.filter(b => b.user_id === parseInt(userId));

    return { 
      data: { 
        bookings,
        total: bookings.length,
      } 
    };
  },

  // Get owner's bookings (for their bikes)
  async getOwnerBookings(providerId) {
    await delay(600);

    const bookings = mockBookings.filter(b => b.provider_id === parseInt(providerId));

    return { 
      data: { 
        bookings,
        total: bookings.length,
      } 
    };
  },

  // Get booking by ID
  async getBookingById(bookingId) {
    await delay(500);

    const booking = mockBookings.find(b => b.booking_id === parseInt(bookingId));

    if (!booking) {
      throw {
        response: {
          status: 404,
          data: { message: 'Booking not found' },
        },
      };
    }

    return { data: { booking } };
  },

  // Cancel booking (renter)
  async cancelBooking(bookingId) {
    await delay(800);

    const booking = mockBookings.find(b => b.booking_id === parseInt(bookingId));

    if (!booking) {
      throw {
        response: {
          status: 404,
          data: { message: 'Booking not found' },
        },
      };
    }

    if (booking.status === 'completed') {
      throw {
        response: {
          status: 400,
          data: { message: 'Cannot cancel a completed booking' },
        },
      };
    }

    return { 
      data: { 
        message: 'Booking cancelled successfully' 
      } 
    };
  },

  // Complete booking (owner/system)
  async completeBooking(bookingId) {
    await delay(800);

    return { 
      data: { 
        message: 'Booking completed' 
      } 
    };
  },

  // Get all bookings (admin)
  async getAllBookings() {
    await delay(600);

    return { 
      data: { 
        bookings: mockBookings,
        total: mockBookings.length,
      } 
    };
  },
};

export default bookingsService;
