import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Crown, Zap, Users, TrendingUp, Plus } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import apiClient from '../api/appclient';
import { useAuth } from '../Context/AuthContext';
import Loader from '../components/Loader';
import AddCarModal from '../components/AddCarModal';

const InventoryManager = () => {
  const [filter, setFilter] = useState('all');
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/vehicles');
      if (res.data.success) {
        setVehicles(res.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch vehicles:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const filtered = filter === 'all' ? vehicles : vehicles.filter((car) => (car.category || 'Standard').toLowerCase() === filter.toLowerCase());

  const stats = [
    { icon: Zap, label: 'Total Vehicles', value: vehicles.length, color: '#c5a059' },
    { icon: Crown, label: 'Premium Models', value: vehicles.filter((c) => (c.category || '').toLowerCase() === 'premium').length, color: '#FFB400' },
    { icon: TrendingUp, label: 'Avg Price', value: vehicles.length > 0 ? `₹${Math.round(vehicles.reduce((a, b) => a + (b.price || 0), 0) / vehicles.length).toLocaleString('en-IN')}` : '₹0', color: '#00D4FF' },
    { icon: Users, label: 'In Stock', value: vehicles.filter(c => c.status === 'available').length, color: '#00FF41' },
  ];

  if (loading) return <Loader />;

  return (
    <div className="flex min-h-screen bg-background text-white overflow-x-hidden font-sans">
      <Sidebar />

      <div className="flex-grow md:ml-64 transition-all duration-300 relative z-0">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Navbar />

          <main className="mt-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex items-end justify-between mb-12">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tight mb-2 leading-tight">
                  PREMIUM <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x">INVENTORY</span>
                </h1>
                <p className="text-gray-400 text-lg md:text-xl font-light tracking-wide max-w-2xl">
                  Curated selection of Standard and Premium vehicles
                </p>
              </motion.div>

              {/* Add Car Button (Admin Only) */}
              {user && user.role !== 'customer' && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAddModal(true)}
                  className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20"
                >
                  <Plus size={20} />
                  <span className="hidden md:inline">Add Vehicle</span>
                </motion.button>
              )}
            </div>

            {/* Stats Grid */}
            <motion.div
              variants={{ visible: { staggerChildren: 0.1 } }}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
            >
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card p-6 border border-white/5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                        <p className="text-3xl font-black text-white">{stat.value}</p>
                      </div>
                      <Icon style={{ color: stat.color }} size={28} />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Filter Buttons */}
            <div className="flex gap-4 mb-8 flex-wrap">
              {['all', 'standard', 'premium'].map((f) => (
                <motion.button
                  key={f}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setFilter(f)}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${filter === f
                    ? 'bg-primary text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </motion.button>
              ))}
            </div>

            {/* Inventory Grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-gray-400 text-lg">No vehicles found in this category.</p>
              </div>
            ) : (
              <motion.div
                variants={{ visible: { staggerChildren: 0.05 } }}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((car, idx) => (
                  <motion.div
                    key={car._id || idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ y: -12 }}
                    onClick={() => navigate(`/booking/${car._id}`)}
                    className={`glass-card cursor-pointer group overflow-hidden border ${car.category === 'premium' ? 'border-yellow-500/20 hover:border-yellow-500/40' : 'border-white/5 hover:border-primary/30'
                      } relative`}
                  >
                    {/* Badge */}
                    {car.badge && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-xs font-black text-black"
                      >
                        {car.badge}
                      </motion.div>
                    )}

                    {/* Image Container */}
                    <div className="w-full h-48 overflow-hidden bg-black/40">
                      {car.images && car.images[0] ? (
                        <img
                          src={car.images[0]}
                          alt={car.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80'; }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600">
                          <Crown size={40} />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition duration-300">{car.name}</h3>
                      <p className="text-sm text-gray-400 mb-4">{car.model} • {car.status}</p>

                      {/* Specs Grid */}
                      <div className="grid grid-cols-3 gap-2 mb-4 text-center text-xs">
                        {car.specifications && Object.entries(car.specifications).slice(0, 3).map(([key, val]) => (
                          <div
                            key={key}
                            className="bg-white/5 hover:bg-white/10 rounded-lg p-2 transition duration-300"
                          >
                            <p className="text-gray-500 mb-1 uppercase">{key}</p>
                            <p className="font-bold text-white">{val}</p>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-white/10 my-4" />

                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Price</p>
                          <p className="text-lg font-black text-primary">₹{car.price?.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="text-right">
                          {/* Optional: Add more details here */}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </main>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <AddCarModal onClose={() => setShowAddModal(false)} onRefresh={fetchVehicles} />
      )}
    </div>
  );
};

export default InventoryManager;
