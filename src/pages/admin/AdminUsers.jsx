import { useState, useEffect } from 'react';
import { Search, MoreVertical, User, Bike as BikeIcon, Ban, CheckCircle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import adminService from '../../services/admin.service';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [actionMenuId, setActionMenuId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await adminService.getAllUsers();
      setUsers(response.data.users);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSuspend = async (userId) => {
    try {
      await adminService.suspendUser(userId);
      toast.success('User suspended');
      setActionMenuId(null);
    } catch (error) {
      toast.error('Failed to suspend user');
    }
  };

  const handleActivate = async (userId) => {
    try {
      await adminService.activateUser(userId);
      toast.success('User activated');
      setActionMenuId(null);
    } catch (error) {
      toast.error('Failed to activate user');
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      (user.username || user.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (user.email || '').toLowerCase().includes(search.toLowerCase()) ||
      (user.mobile_number || '').includes(search);
    
    const matchesFilter = filter === 'all' || user.type === filter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Users</h1>
          <p className="text-muted-foreground">Manage all platform users</p>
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
              placeholder="Search users..."
              className="input-premium pl-10"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-premium w-full md:w-48"
          >
            <option value="all">All Users</option>
            <option value="renter">Renters</option>
            <option value="owner">Owners</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="card-premium overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="table-header">
                <th className="px-6 py-4 text-left">User</th>
                <th className="px-6 py-4 text-left">Contact</th>
                <th className="px-6 py-4 text-left">Type</th>
                <th className="px-6 py-4 text-left">Joined</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="table-row">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 skeleton rounded-full" />
                        <div className="h-4 skeleton w-32" />
                      </div>
                    </td>
                    <td className="px-6 py-4"><div className="h-4 skeleton w-40" /></td>
                    <td className="px-6 py-4"><div className="h-6 skeleton w-20" /></td>
                    <td className="px-6 py-4"><div className="h-4 skeleton w-24" /></td>
                    <td className="px-6 py-4"><div className="h-8 skeleton w-8 ml-auto" /></td>
                  </tr>
                ))
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.user_id || user.provider_id} className="table-row">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                          user.type === 'owner' ? 'bg-primary' : 'bg-info'
                        }`}>
                          {(user.username || user.name || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{user.username || user.name}</p>
                          <p className="text-sm text-muted-foreground">
                            ID: {user.user_id || user.provider_id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-foreground">{user.email || '-'}</p>
                      <p className="text-sm text-muted-foreground">{user.mobile_number}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                        user.type === 'owner' 
                          ? 'bg-primary/10 text-primary' 
                          : 'bg-info/10 text-info'
                      }`}>
                        {user.type === 'owner' ? <BikeIcon className="w-3 h-3" /> : <User className="w-3 h-3" />}
                        {user.type === 'owner' ? 'Owner' : 'Renter'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right relative">
                      <button
                        onClick={() => setActionMenuId(actionMenuId === user.user_id ? null : user.user_id)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                      >
                        <MoreVertical className="w-5 h-5 text-muted-foreground" />
                      </button>
                      {actionMenuId === user.user_id && (
                        <div className="absolute right-6 top-12 z-10 w-48 bg-card rounded-lg shadow-lg border border-border py-1">
                          <button
                            onClick={() => handleActivate(user.user_id)}
                            className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors w-full text-left"
                          >
                            <CheckCircle className="w-4 h-4 text-success" />
                            Activate
                          </button>
                          <button
                            onClick={() => handleSuspend(user.user_id)}
                            className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors w-full text-left"
                          >
                            <Ban className="w-4 h-4 text-warning" />
                            Suspend
                          </button>
                          <button
                            className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors w-full text-left text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
