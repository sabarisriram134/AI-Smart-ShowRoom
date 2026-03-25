import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Clock, Zap, Check } from 'lucide-react';

const ServiceTokenManager = () => {
  const [token, setToken] = useState(null);
  const [queue, setQueue] = useState([
    { id: 'T001', customer: 'John Doe', service: 'Oil Change', status: 'In Progress', time: '2:45 PM' },
    { id: 'T002', customer: 'Jane Smith', service: 'Tire Rotation', status: 'Waiting', time: '3:00 PM' },
    { id: 'T003', customer: 'Mike Johnson', service: 'Battery Check', status: 'Completed', time: '2:15 PM' },
  ]);

  const services = [
    { id: 'oil', name: 'Oil Change', duration: '30 min', price: '₹3,735', icon: '🛢️', slots: 5 },
    { id: 'tire', name: 'Tire Rotation', duration: '45 min', price: '₹5,395', icon: '🛞', slots: 3 },
    { id: 'battery', name: 'Battery Check', duration: '15 min', price: '₹0', icon: '🔋', slots: 8 },
    { id: 'brake', name: 'Brake Service', duration: '60 min', price: '₹9,960', icon: '🛑', slots: 2 },
  ];

  const bookService = (service) => {
    const newToken = {
      id: `T${Math.random().toString().slice(2, 6)}`,
      service: service.name,
      bookedAt: new Date().toLocaleTimeString(),
      status: 'Confirmed',
      position: queue.length + 1,
    };
    setToken(newToken);
    setQueue([...queue, newToken]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#080808] to-[#0F0F0F] p-8 pt-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-3"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Ticket className="text-luxury-gold" size={32} />
          </motion.div>
          <div>
            <h1 className="display-lg text-white">Service Tokens</h1>
            <p className="text-luxury-gray">Real-time appointment booking with queue management</p>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Services Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <h2 className="heading-lg text-white mb-6">Available Services</h2>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.2,
                  },
                },
              }}
            >
              {services.map((service) => (
                <motion.button
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => bookService(service)}
                  className="luxury-card p-6 text-left group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      className="text-4xl"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      {service.icon}
                    </motion.div>
                    <span className="text-xs font-black text-luxury-gold bg-luxury-gold/10 px-3 py-1 rounded">
                      {service.slots} SLOTS
                    </span>
                  </div>
                  <h3 className="heading-md text-white mb-2 group-hover:text-luxury-gold transition">{service.name}</h3>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-luxury-gray flex items-center gap-1">
                      <Clock size={16} /> {service.duration}
                    </span>
                    <span className="text-luxury-gold font-bold">{service.price}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="w-full luxury-btn luxury-btn-cyber text-sm"
                  >
                    Book Now
                  </motion.button>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          {/* Token Display */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="heading-lg text-white mb-6">Your Token</h2>
            <AnimatePresence mode="wait">
              {token ? (
                <motion.div
                  key="token"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="luxury-card-gold p-8 text-center"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-5xl font-black text-luxury-gold mb-4"
                  >
                    {token.id}
                  </motion.div>
                  <h3 className="heading-md text-white mb-2">{token.service}</h3>
                  <motion.div
                    className="flex items-center justify-center gap-2 text-luxury-gray mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Check size={20} className="text-luxury-gold" />
                    <span>{token.status}</span>
                  </motion.div>
                  <div className="bg-white/5 p-4 rounded-lg mb-6">
                    <p className="text-sm text-luxury-gray mb-2">Position in Queue</p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-3xl font-black text-luxury-gold"
                    >
                      {token.position}
                    </motion.p>
                  </div>
                  <p className="text-xs text-luxury-gray">Booked at: {token.bookedAt}</p>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="luxury-card p-8 text-center"
                >
                  <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Zap size={48} className="text-luxury-gold/40 mx-auto mb-4" />
                  </motion.div>
                  <p className="text-luxury-gray">Book a service to receive your token</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Live Queue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12"
        >
          <h2 className="heading-lg text-white mb-6">Live Service Queue</h2>
          <div className="space-y-3">
            {queue.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ x: 8, transition: { duration: 0.2 } }}
                className={`luxury-card p-4 flex items-center justify-between cursor-pointer ${item.status === 'In Progress' ? 'luxury-card-gold' : ''
                  }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="font-black text-2xl text-luxury-gold"
                  >
                    {item.id}
                  </motion.div>
                  <div>
                    <p className="font-bold text-white">{item.customer}</p>
                    <p className="text-sm text-luxury-gray">{item.service}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-black px-3 py-1 rounded ${item.status === 'In Progress'
                      ? 'bg-luxury-gold/20 text-luxury-gold'
                      : item.status === 'Completed'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                    {item.status}
                  </span>
                  <span className="text-luxury-gray text-sm flex items-center gap-1">
                    <Clock size={16} /> {item.time}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceTokenManager;
