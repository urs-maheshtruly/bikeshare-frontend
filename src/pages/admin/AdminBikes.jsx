import { useState, useEffect } from 'react';
import { Search, MapPin, Star, MoreVertical, Ban, CheckCircle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import bikesService from '../../services/bikes.service';

const AdminBikes = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [actionMenuId, setActionMenuId] = useState(null);

  useEffect(() => {
    fetchBikes();
  }, []);

  const fetchBikes = async () => {
    try {
      const response = await bikesService.getAdminBikes();
      setBikes(response.data.bikes);
    } catch (error) {
      console.error('Failed to fetch bikes:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBikes = bikes.filter(bike => {
    const matchesSearch = 
      bike.vehicle_name.toLowerCase().includes(search.toLowerCase()) ||
      bike.provider_name.toLowerCase().includes(search.toLowerCase()) ||
      bike.city.toLowerCase().includes(search.toLowerCase());
    
    const matchesFilter = filter === 'all' || bike.status === filter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">All Bikes</h1>
          <p className="text-muted-foreground">Manage all bike listings on the platform</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card-premium p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bikes..."
              className="input-premium pl-10"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-premium w-full md:w-48"
          >
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="rented">Rented</option>
          </select>
        </div>
      </div>

      {/* Bikes Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card-premium overflow-hidden">
              <div className="aspect-video skeleton" />
              <div className="p-4 space-y-3">
                <div className="h-5 skeleton w-3/4" />
                <div className="h-4 skeleton w-1/2" />
                <div className="h-4 skeleton w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredBikes.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBikes.map((bike) => (
            <div key={bike.vehicle_id} className="card-premium overflow-hidden">
              <div className="aspect-video bg-muted relative">
                <img
                  src={bike.vehicle_image}
                  alt={bike.vehicle_name}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
                  bike.status === 'available' ? 'badge-success' : 'badge-warning'
                }`}>
                  {bike.status}
                </div>
                <div className="absolute top-3 right-3">
                  <button
                    onClick={() => setActionMenuId(actionMenuId === bike.vehicle_id ? null : bike.vehicle_id)}
                    className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                  {actionMenuId === bike.vehicle_id && (
                    <div className="absolute right-0 top-10 z-10 w-40 bg-card rounded-lg shadow-lg border border-border py-1">
                      <button className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors w-full text-left">
                        <CheckCircle className="w-4 h-4 text-success" />
                        Approve
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors w-full text-left">
                        <Ban className="w-4 h-4 text-warning" />
                        Suspend
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors w-full text-left text-destructive">
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1">{bike.vehicle_name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{bike.provider_name}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {bike.city}
                  </div>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    {bike.rating}
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border flex justify-between">
                  <span className="font-semibold text-primary">${bike.price_per_hour}/hr</span>
                  <span className="text-muted-foreground">${bike.price_per_day}/day</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card-premium p-12 text-center">
          <p className="text-muted-foreground">No bikes found</p>
        </div>
      )}
    </div>
  );
};

export default AdminBikes;
