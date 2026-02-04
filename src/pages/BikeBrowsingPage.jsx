import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, MapPin, Star, Clock, Bike, X, SlidersHorizontal } from 'lucide-react';
import bikesService from '../services/bikes.service';

const BikeCard = ({ bike }) => (
  <Link to={`/bikes/${bike.vehicle_id}`} className="card-interactive overflow-hidden group">
    <div className="aspect-[4/3] bg-muted relative overflow-hidden">
      <img
        src={bike.vehicle_image}
        alt={bike.vehicle_name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
        bike.status === 'available' ? 'badge-success' : 'badge-warning'
      }`}>
        {bike.status === 'available' ? 'Available' : 'Rented'}
      </div>
    </div>
    <div className="p-5">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
          {bike.vehicle_name}
        </h3>
        <div className="flex items-center gap-1 text-amber-500">
          <Star className="w-4 h-4 fill-current" />
          <span className="text-sm font-medium">{bike.rating}</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {bike.description}
      </p>
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <MapPin className="w-4 h-4" />
        <span>{bike.location}, {bike.city}</span>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div>
          <span className="text-2xl font-bold text-primary">${bike.price_per_hour}</span>
          <span className="text-muted-foreground">/hour</span>
        </div>
        <div className="text-sm text-muted-foreground">
          ${bike.price_per_day}/day
        </div>
      </div>
    </div>
  </Link>
);

const SkeletonCard = () => (
  <div className="card-premium overflow-hidden">
    <div className="aspect-[4/3] skeleton" />
    <div className="p-5 space-y-3">
      <div className="h-6 skeleton w-3/4" />
      <div className="h-4 skeleton w-full" />
      <div className="h-4 skeleton w-2/3" />
      <div className="pt-3 border-t border-border">
        <div className="h-8 skeleton w-1/3" />
      </div>
    </div>
  </div>
);

const BikeBrowsingPage = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    city: searchParams.get('city') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    status: searchParams.get('status') || 'available',
    sortBy: searchParams.get('sortBy') || '',
  });

  useEffect(() => {
    fetchBikes();
  }, []);

  const fetchBikes = async () => {
    setLoading(true);
    try {
      const response = await bikesService.getAllBikes(filters);
      setBikes(response.data.bikes);
    } catch (error) {
      console.error('Failed to fetch bikes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBikes();
    // Update URL params
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      city: '',
      minPrice: '',
      maxPrice: '',
      status: 'available',
      sortBy: '',
    });
    setSearchParams({});
  };

  const cities = ['New York', 'Los Angeles', 'Chicago', 'Miami', 'Boston'];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Browse Bikes</h1>
          <p className="text-muted-foreground">Find the perfect bike for your next adventure</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="card-premium p-4 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                placeholder="Search bikes by name, type, or location..."
                className="input-premium pl-12"
              />
            </div>
            <select
              value={filters.city}
              onChange={(e) => setFilters({ ...filters, city: e.target.value })}
              className="input-premium w-full lg:w-48"
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
              className="input-premium w-full lg:w-48"
            >
              <option value="">Sort by</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary lg:hidden"
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filters
            </button>
            <button type="submit" className="btn-primary">
              <Search className="w-5 h-5" />
              Search
            </button>
          </form>

          {/* Extended Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Min Price/Hour</label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  placeholder="$0"
                  className="input-premium"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Max Price/Hour</label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  placeholder="$100"
                  className="input-premium"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="input-premium"
                >
                  <option value="">All</option>
                  <option value="available">Available Only</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn-secondary w-full"
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            {loading ? 'Loading...' : `${bikes.length} bikes found`}
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Filter className="w-4 h-4" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        {/* Bike Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : bikes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
            {bikes.map((bike) => (
              <BikeCard key={bike.vehicle_id} bike={bike} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
              <Bike className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No bikes found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BikeBrowsingPage;
