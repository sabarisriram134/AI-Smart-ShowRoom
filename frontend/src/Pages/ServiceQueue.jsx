import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Wrench, Clock, User, Car, AlertCircle, CheckCircle2, Filter, Plus, Loader } from 'lucide-react';
import apiClient from '../api/appclient';
import { useAuth } from '../Context/AuthContext';

const ServiceCard = ({ service, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const priorityColor = {
    High: 'from-red-500/20 to-red-600/10',
    Medium: 'from-yellow-500/20 to-yellow-600/10',
    Low: 'from-green-500/20 to-green-600/10'
  };

  const priorityBorder = {
    High: 'border-red-500/40',
    Medium: 'border-yellow-500/40',
    Low: 'border-green-500/40'
  };

  // Safe access to priority with default
  const priority = service.priority_level || 'Medium';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={`rounded-[30px] p-8 bg-gradient-to-br ${priorityColor[priority]} border ${priorityBorder[priority]} backdrop-blur-xl hover:border-blue-500/40 transition-all`}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
            <Car className="text-blue-400" size={24} />
          </div>
          <div>
            <p className="text-white font-black text-lg">{service.vehicle_info || service.vehicleId?.model || 'Vehicle'}</p>
            <p className="text-white/40 text-sm font-medium">{service.customer_name || service.customerId?.name || 'Customer'}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${priority === 'High' ? 'bg-red-500/30 text-red-200' :
            priority === 'Medium' ? 'bg-yellow-500/30 text-yellow-200' :
              'bg-green-500/30 text-green-200'
          }`}>
          {priority}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-white/10">
        <div>
          <p className="text-white/40 text-xs font-bold mb-2">Type</p>
          <p className="text-white font-bold">{service.service_type}</p>
        </div>
        <div>
          <p className="text-white/40 text-xs font-bold mb-2">Scheduled</p>
          <div className="flex items-center gap-2 text-white font-bold">
            <Clock size={16} /> {service.scheduled_time || 'TBD'}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {service.status === 'In Progress' ? (
            <AlertCircle className="text-yellow-400" size={20} />
          ) : (
            <CheckCircle2 className="text-green-400" size={20} />
          )}
          <span className="text-white/70 font-bold">{service.status}</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
        >
          →
        </motion.button>
      </div>
    </motion.div>
  );
};

const AddServiceModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    vehicle: '',
    customer: '',
    type: 'Maintenance',
    priority: 'Medium',
    time: ''
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await apiClient.post('/service', {
        vehicle_info: formData.vehicle,
        customer_name: formData.customer,
        service_type: formData.type.toLowerCase(),
        priority_level: formData.priority, // Attempt to hint priority
        scheduled_time: formData.time,
        scheduled_date: new Date(),
        status: 'pending' // Default
      });

      if (response.data.success || response.data.service) {
        onAdd(response.data.service);
        onClose();
      }
    } catch (error) {
      console.error("Failed to create service:", error);
      alert("Failed to create service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1b1e] p-8 rounded-3xl w-full max-w-md border border-white/10">
        <h2 className="text-2xl font-bold mb-6 text-white">Schedule Service</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Vehicle</label>
            <input
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
              value={formData.vehicle}
              onChange={e => setFormData({ ...formData, vehicle: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Customer</label>
            <input
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
              value={formData.customer}
              onChange={e => setFormData({ ...formData, customer: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Type</label>
              <select
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
              >
                <option>Maintenance</option>
                <option>Repair</option>
                <option>Inspection</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Priority</label>
              <select
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value })}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Time</label>
            <input
              required
              type="time"
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
              value={formData.time}
              onChange={e => setFormData({ ...formData, time: e.target.value })}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold transition-colors">Cancel</button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold transition-colors disabled:opacity-50"
            >
              {loading ? 'Scheduling...' : 'Schedule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ServiceQueue = () => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All');
  const { user } = useAuth(); // If we need user context

  // Fetch Services on Mount
  React.useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await apiClient.get('/service');
      // Verify structure: { count: N, services: [...] }
      if (response.data.services) {
        setServices(response.data.services);
      }
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredServices = services.filter(s => {
    if (filter === 'All') return true;
    if (filter === 'Active') return s.status === 'in_progress' || s.status === 'pending';
    if (filter === 'Waiting') return s.status === 'scheduled';
    return true;
  });

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="text-blue-400" size={24} />
            <span className="text-blue-400 font-black uppercase tracking-[0.2em] text-xs">Operations</span>
          </div>
          <h1 className="text-6xl font-black mb-4">Service Queue</h1>
          <p className="text-white/50 text-lg">Manage scheduled vehicle services and maintenance</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            { label: 'Active Services', value: '12', icon: Wrench },
            { label: 'Waiting', value: '8', icon: Clock },
            { label: 'Completed', value: '145', icon: CheckCircle2 },
            { label: 'Technicians', value: '6', icon: User }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-[30px] bg-gradient-to-br from-white/5 to-white/2 border border-white/10 hover:border-blue-500/30 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                <stat.icon className="text-blue-400" size={20} />
              </div>
              <p className="text-3xl font-black text-white">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setFilter(filter === 'All' ? 'Active' : filter === 'Active' ? 'Waiting' : 'All')}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-300 font-bold hover:bg-blue-500/30 transition-all"
          >
            <Filter size={20} /> Filter: {filter}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowModal(true)}
            className="ml-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-black rounded-full hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all flex items-center gap-2"
          >
            <Plus size={20} /> New Service
          </motion.button>
        </motion.div>

        {/* Service Cards Grid */}
        {isLoading ? (
          <div className="text-center py-20">
            <Loader className="animate-spin mx-auto mb-4 text-blue-500" size={32} />
            <p className="text-white/50">Loading service queue...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredServices.map((service, i) => (
              <ServiceCard key={service._id} service={service} delay={i * 0.1} />
            ))}
            {filteredServices.length === 0 && (
              <div className="col-span-full text-center py-12 bg-white/5 rounded-3xl border border-white/10">
                <p className="text-white/40">No services found in this category.</p>
              </div>
            )}
          </div>
        )}

        {showModal && (
          <AddServiceModal
            onClose={() => setShowModal(false)}
            onAdd={(newService) => setServices([newService, ...services])}
          />
        )}
      </div>
    </div>
  );
};

export default ServiceQueue;