import api from './axios';
import { mockUsers, mockProviders } from './mockData';

// Simulated delay helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Generate mock JWT token
const generateToken = (user) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    sub: user.user_id || user.provider_id,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  }));
  const signature = btoa('mock_signature');
  return `${header}.${payload}.${signature}`;
};

const authService = {
  // Login for all roles
  async login(credentials) {
    await delay(800);

    const { email, password, role } = credentials;

    // Mock validation
    if (!email || !password) {
      throw {
        response: {
          status: 400,
          data: { message: 'Email and password are required' },
        },
      };
    }

    // Mock admin login
    if (role === 'ADMIN' && email === 'admin@bikerent.com' && password === 'admin123') {
      const adminUser = {
        user_id: 0,
        username: 'Admin',
        email: 'admin@bikerent.com',
        role: 'ADMIN',
      };
      const token = generateToken(adminUser);
      return { data: { user: adminUser, token } };
    }

    // Mock owner login
    if (role === 'OWNER') {
      const owner = mockProviders.find(p => p.email === email);
      if (owner && password === 'password123') {
        const token = generateToken({ ...owner, role: 'OWNER' });
        return { data: { user: { ...owner, role: 'OWNER' }, token } };
      }
    }

    // Mock renter login
    if (role === 'RENTER') {
      const renter = mockUsers.find(u => u.username === email || u.mobile_number === email);
      if (renter && password === 'password123') {
        const token = generateToken(renter);
        return { data: { user: renter, token } };
      }
    }

    // Invalid credentials
    throw {
      response: {
        status: 401,
        data: { message: 'Invalid credentials' },
      },
    };
  },

  // Register renter
  async registerRenter(userData) {
    await delay(1000);

    const { username, mobile_number, pin, confirmPin } = userData;

    // Validation
    if (!username || !mobile_number || !pin) {
      throw {
        response: {
          status: 400,
          data: { message: 'All fields are required' },
        },
      };
    }

    if (pin !== confirmPin) {
      throw {
        response: {
          status: 400,
          data: { message: 'PINs do not match' },
        },
      };
    }

    // Check if user exists
    const existingUser = mockUsers.find(u => u.mobile_number === mobile_number);
    if (existingUser) {
      throw {
        response: {
          status: 409,
          data: { message: 'User with this mobile number already exists' },
        },
      };
    }

    // Create new user
    const newUser = {
      user_id: mockUsers.length + 1,
      username,
      mobile_number,
      role: 'RENTER',
      created_at: new Date().toISOString(),
    };

    const token = generateToken(newUser);
    return { data: { user: newUser, token, message: 'Registration successful' } };
  },

  // Register owner
  async registerOwner(ownerData) {
    await delay(1000);

    const { name, email, mobile_number, password, confirmPassword, ...addressData } = ownerData;

    // Validation
    if (!name || !email || !mobile_number || !password) {
      throw {
        response: {
          status: 400,
          data: { message: 'All fields are required' },
        },
      };
    }

    if (password !== confirmPassword) {
      throw {
        response: {
          status: 400,
          data: { message: 'Passwords do not match' },
        },
      };
    }

    // Check if owner exists
    const existingOwner = mockProviders.find(p => p.email === email);
    if (existingOwner) {
      throw {
        response: {
          status: 409,
          data: { message: 'Owner with this email already exists' },
        },
      };
    }

    // Create new owner
    const newOwner = {
      provider_id: mockProviders.length + 1,
      name,
      email,
      mobile_number,
      role: 'OWNER',
      ...addressData,
      created_at: new Date().toISOString(),
      total_bikes: 0,
      total_earnings: 0,
      rating: 0,
    };

    const token = generateToken({ ...newOwner, role: 'OWNER' });
    return { data: { user: { ...newOwner, role: 'OWNER' }, token, message: 'Registration successful' } };
  },

  // Logout
  async logout() {
    await delay(300);
    localStorage.removeItem('bikerent_token');
    localStorage.removeItem('bikerent_user');
    return { data: { message: 'Logged out successfully' } };
  },

  // Get current user
  async getCurrentUser() {
    await delay(500);
    const userStr = localStorage.getItem('bikerent_user');
    const token = localStorage.getItem('bikerent_token');

    if (!userStr || !token) {
      throw {
        response: {
          status: 401,
          data: { message: 'Not authenticated' },
        },
      };
    }

    const user = JSON.parse(userStr);
    return { data: { user } };
  },

  // Update profile
  async updateProfile(profileData) {
    await delay(800);
    const userStr = localStorage.getItem('bikerent_user');
    
    if (!userStr) {
      throw {
        response: {
          status: 401,
          data: { message: 'Not authenticated' },
        },
      };
    }

    const currentUser = JSON.parse(userStr);
    const updatedUser = { ...currentUser, ...profileData };
    
    return { data: { user: updatedUser, message: 'Profile updated successfully' } };
  },
};

export default authService;
