import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Zap, DollarSign, Users, Star, TrendingUp } from 'lucide-react';

const InventoryManager = () => {
  const [filter, setFilter] = useState('all');

  const inventory = [
    {
      id: 1,
      name: 'Tesla Model S Plaid',
      category: 'Premium',
      price: 9130000, // ₹91.3L
      mileage: 5234,
      image: 'https://images.unsplash.com/photo-1560958089-b8a63c500ef0?w=500&h=400&fit=crop',
      status: 'Limited Edition 1 of 250',
      specs: { power: '1020 hp', range: '405 mi', accel: '2.1s' },
      badge: 'LIMITED',
    },
    {
      id: 2,
      name: 'BMW 3 Series',
      category: 'Standard',
      price: 3735000, // ₹37.35L
      mileage: 12500,
      image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=400&fit=crop',
      status: 'Best Seller',
      specs: { power: '382 hp', range: '450 mi', accel: '4.8s' },
    },
    {
      id: 3,
      name: 'Mercedes-AMG C63',
      category: 'Premium',
      price: 7885000, // ₹78.85L
      mileage: 8900,
      image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=500&h=400&fit=crop',
      status: 'Executive Series',
      specs: { power: '503 hp', range: '400 mi', accel: '3.4s' },
      badge: 'PREMIUM',
    },
    {
      id: 4,
      name: 'Toyota Camry',
      category: 'Standard',
      price: 2656000, // ₹26.56L
      mileage: 22100,
      image: 'https://images.unsplash.com/photo-1623662292411-833d05fbd052?w=500&h=400&fit=crop',
      status: 'Reliable Choice',
      specs: { power: '203 hp', range: '520 mi', accel: '8.2s' },
    },
    {
      id: 5,
      name: 'Porsche 911 Carrera',
      category: 'Premium',
      price: 9545000, // ₹95.45L
      mileage: 6543,
      image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=500&h=400&fit=crop',
      status: 'Legendary Icon 1 of 500',
      specs: { power: '443 hp', range: '380 mi', accel: '3.5s' },
      badge: 'HERITAGE',
    },
    {
      id: 6,
      name: 'Honda Civic',
      category: 'Standard',
      price: 2324000, // ₹23.24L
      mileage: 35200,
      image: 'https://images.unsplash.com/photo-1611818759347-82e0c9f2aa78?w=500&h=400&fit=crop',
      status: 'Perfect for Daily',
      specs: { power: '158 hp', range: '480 mi', accel: '8.8s' },
    },
  ];

  const filtered = filter === 'all' ? inventory : inventory.filter((car) => car.category.toLowerCase() === filter);

  const stats = [
    { icon: Zap, label: 'Total Vehicles', value: inventory.length, color: '#c5a059' },
    { icon: Crown, label: 'Premium Models', value: inventory.filter((c) => c.category === 'Premium').length, color: '#FFB400' },
    { icon: TrendingUp, label: 'Avg Price', value: `₹${Math.round(inventory.reduce((a, b) => a + b.price, 0) / inventory.length).toLocaleString('en-IN')}`, color: '#00D4FF' },
    { icon: Users, label: 'In Stock', value: inventory.length, color: '#00FF41' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#080808] to-[#0F0F0F] p-4 md:p-8 pt-24 md:pt-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="display-lg md:display-md text-white mb-2">Premium Inventory</h1>
          <p className="text-base md:text-lg text-luxury-gray">Curated selection of Standard and Premium vehicles</p>
        </motion.div>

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
                className="luxury-card p-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-luxury-gray text-sm font-bold mb-2">{stat.label}</p>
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
              className={`luxury-btn text-sm ${filter === f ? 'luxury-btn-primary' : 'luxury-btn-secondary'
                }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </motion.button>
          ))}
        </div>

        {/* Inventory Grid */}
        <motion.div
          variants={{ visible: { staggerChildren: 0.05 } }}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((car, idx) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -12 }}
              className={`luxury-card cursor-pointer group overflow-hidden ${car.category === 'Premium' ? 'luxury-card-gold' : ''
                }`}
            >
              {/* Badge */}
              {car.badge && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-gold/50 flex items-center justify-center"
                >
                  <span className="text-xs font-black text-white">{car.badge}</span>
                </motion.div>
              )}

              {/* Image Container */}
              <div className="w-full h-48 overflow-hidden bg-gradient-to-br from-white/10 to-white/5">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="heading-md text-white mb-1 group-hover:text-luxury-gold transition duration-300">{car.name}</h3>
                <p className="text-sm text-luxury-gray mb-4">{car.status}</p>

                {/* Specs Grid */}
                <motion.div
                  className="grid grid-cols-3 gap-2 mb-4 text-center text-xs"
                  initial="hidden"
                  whileInView="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.05,
                      },
                    },
                  }}
                >
                  {Object.entries(car.specs).map(([key, val]) => (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="bg-white/5 hover:bg-white/10 rounded p-2 transition duration-300"
                    >
                      <p className="text-luxury-gray mb-1">{key}</p>
                      <p className="font-bold text-white">{val}</p>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Divider */}
                <div className="border-t border-white/10 my-4" />

                {/* Footer */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-luxury-gray mb-1">Starting Price</p>
                    <p className="heading-sm text-luxury-gold">₹{car.price.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-luxury-gray mb-1">Mileage</p>
                    <p className="font-bold text-white">{car.mileage.toLocaleString()} km</p>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full luxury-btn luxury-btn-cyber text-xs font-bold"
                >
                  Explore Options
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default InventoryManager;
