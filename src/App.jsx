import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AuthLayout from './layouts/AuthLayout';
import AdminLayout from './layouts/AdminLayout';
import OwnerLayout from './layouts/OwnerLayout';
import RenterLayout from './layouts/RenterLayout';

// Route Guards
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';

// Public Pages
import LandingPage from './pages/LandingPage';
import RoleSelectPage from './pages/RoleSelectPage';
import LoginPage from './pages/LoginPage';
import RegisterRenterPage from './pages/RegisterRenterPage';
import RegisterOwnerPage from './pages/RegisterOwnerPage';
import BikeBrowsingPage from './pages/BikeBrowsingPage';
import BikeDetailsPage from './pages/BikeDetailsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminBikes from './pages/admin/AdminBikes';
import AdminPendingBikes from './pages/admin/AdminPendingBikes';

// Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard';

// Renter Pages
import RenterDashboard from './pages/renter/RenterDashboard';

// Placeholder
import PlaceholderPage from './pages/PlaceholderPage';
import NotFound from './pages/NotFound';

const App = () => (
  <ThemeProvider>
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'hsl(var(--card))',
            color: 'hsl(var(--foreground))',
            border: '1px solid hsl(var(--border))',
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          {/* Public Routes with Layout */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/bikes" element={<BikeBrowsingPage />} />
            <Route path="/bikes/:id" element={<BikeDetailsPage />} />
            <Route path="/how-it-works" element={<PlaceholderPage title="How It Works" />} />
          </Route>

          {/* Auth Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/role-select" element={<PublicRoute><RoleSelectPage /></PublicRoute>} />
            <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
            <Route path="/register/renter" element={<PublicRoute><RegisterRenterPage /></PublicRoute>} />
            <Route path="/register/owner" element={<PublicRoute><RegisterOwnerPage /></PublicRoute>} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="bikes" element={<AdminBikes />} />
            <Route path="pending-bikes" element={<AdminPendingBikes />} />
            <Route path="bookings" element={<PlaceholderPage title="All Bookings" />} />
            <Route path="analytics" element={<PlaceholderPage title="Analytics" />} />
            <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          </Route>

          {/* Owner Routes */}
          <Route path="/owner" element={<ProtectedRoute allowedRoles={['OWNER']}><OwnerLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<OwnerDashboard />} />
            <Route path="bikes" element={<PlaceholderPage title="My Bikes" />} />
            <Route path="add-bike" element={<PlaceholderPage title="Add New Bike" />} />
            <Route path="bookings" element={<PlaceholderPage title="Bookings" />} />
            <Route path="earnings" element={<PlaceholderPage title="Earnings" />} />
            <Route path="profile" element={<PlaceholderPage title="Profile" />} />
            <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          </Route>

          {/* Renter Routes */}
          <Route path="/renter" element={<ProtectedRoute allowedRoles={['RENTER']}><RenterLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<RenterDashboard />} />
            <Route path="bookings" element={<PlaceholderPage title="My Bookings" />} />
            <Route path="favorites" element={<PlaceholderPage title="Favorites" />} />
            <Route path="nearby" element={<PlaceholderPage title="Bikes Nearby" />} />
            <Route path="profile" element={<PlaceholderPage title="Profile" />} />
            <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
