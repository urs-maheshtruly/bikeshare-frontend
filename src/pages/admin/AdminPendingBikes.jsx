import { useState, useEffect } from 'react';
import { Check, X, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import bikesService from '../../services/bikes.service';

const AdminPendingBikes = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingBikes();
  }, []);

  const fetchPendingBikes = async () => {
    try {
      const response = await bikesService.getPendingBikes();
      setBikes(response.data.bikes);
    } catch (error) {
      console.error('Failed to fetch pending bikes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (vehicleId) => {
    try {
      await bikesService.approveBike(vehicleId);
      toast.success('Bike approved successfully');
      setBikes(bikes.filter(b => b.vehicle_id !== vehicleId));
    } catch (error) {
      toast.error('Failed to approve bike');
    }
  };

  const handleReject = async (vehicleId) => {
    try {
      await bikesService.rejectBike(vehicleId, 'Does not meet requirements');
      toast.success('Bike rejected');
      setBikes(bikes.filter(b => b.vehicle_id !== vehicleId));
    } catch (error) {
      toast.error('Failed to reject bike');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Pending Approvals</h1>
        <p className="text-muted-foreground">Review and approve new bike listings</p>
      </div>

      {/* Pending Bikes List */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="card-premium p-6">
              <div className="flex gap-6">
                <div className="w-48 h-32 skeleton rounded-lg" />
                <div className="flex-1 space-y-3">
                  <div className="h-6 skeleton w-1/3" />
                  <div className="h-4 skeleton w-1/4" />
                  <div className="h-4 skeleton w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : bikes.length > 0 ? (
        <div className="space-y-4">
          {bikes.map((bike) => (
            <div key={bike.vehicle_id} className="card-premium p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-48 h-32 bg-muted rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-info/20 flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">Image Preview</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{bike.vehicle_name}</h3>
                      <p className="text-muted-foreground">{bike.provider_name}</p>
                    </div>
                    <span className="badge-warning">Pending</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{bike.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="text-foreground">
                      <strong>${bike.price_per_hour}</strong>/hour
                    </span>
                    <span className="text-foreground">
                      <strong>${bike.price_per_day}</strong>/day
                    </span>
                    <span className="text-muted-foreground">
                      Model: {bike.model_year}
                    </span>
                  </div>
                </div>
                <div className="flex md:flex-col gap-2">
                  <button
                    onClick={() => handleApprove(bike.vehicle_id)}
                    className="btn-primary flex-1 md:flex-none"
                  >
                    <Check className="w-4 h-4" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(bike.vehicle_id)}
                    className="btn-secondary flex-1 md:flex-none text-destructive hover:bg-destructive/10"
                  >
                    <X className="w-4 h-4" />
                    Reject
                  </button>
                  <button className="btn-secondary flex-1 md:flex-none">
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card-premium p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-success" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">All caught up!</h3>
          <p className="text-muted-foreground">No pending approvals at the moment</p>
        </div>
      )}
    </div>
  );
};

export default AdminPendingBikes;
