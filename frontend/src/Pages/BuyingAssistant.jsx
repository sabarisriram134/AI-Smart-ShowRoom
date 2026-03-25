import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, SlidersHorizontal, TrendingUp, DollarSign, Gauge, Loader } from 'lucide-react';

const VehicleRecommendation = ({ vehicle, index }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="p-8 rounded-[30px] bg-gradient-to-br from-white/5 to-white/2 border border-white/10 hover:border-green-500/30 transition-all group"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-green-400 font-black text-sm uppercase tracking-widest mb-2">Match: {vehicle.match}%</p>
          <h3 className="text-2xl font-black text-white">{vehicle.name}</h3>
          <p className="text-white/50 font-medium">{vehicle.type}</p>
        </div>
        <div className="text-right">
          <p className="text-white/40 text-xs font-bold uppercase mb-2">Estimated Price</p>
          <p className="text-3xl font-black text-green-400">₹{Math.round(vehicle.price).toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pb-6 mb-6 border-b border-white/10">
        <div>
          <p className="text-white/40 text-xs font-bold mb-2">Engine</p>
          <p className="text-white font-bold">{vehicle.engine}</p>
        </div>
        <div>
          <p className="text-white/40 text-xs font-bold mb-2">Fuel Type</p>
          <p className="text-white font-bold">{vehicle.fuel}</p>
        </div>
        <div>
          <p className="text-white/40 text-xs font-bold mb-2">MPG</p>
          <p className="text-white font-bold">{vehicle.mpg}</p>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate(`/booking/${index + 1}`)}
        className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-400 text-black font-black rounded-full hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] transition-all"
      >
        View Details
      </motion.button>
    </motion.div>
  );
};

const BuyingAssistant = () => {
  const [budget, setBudget] = useState(4150000); // ₹41.5L
  const [fuelType, setFuelType] = useState('Any');
  const [bodyType, setBodyType] = useState('Any');
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Mock Data DB
  const allVehicles = [
    { name: 'Tesla Model 3', type: 'Electric', match: 95, price: 4500000, engine: 'Dual Motor', fuel: 'Electric', mpg: '135', body: 'Sedan' },
    { name: 'BMW 330i', type: 'Sedan', match: 88, price: 4800000, engine: '2.0L Turbo', fuel: 'Gasoline', mpg: '32', body: 'Sedan' },
    { name: 'Audi A4', type: 'Sedan', match: 85, price: 4600000, engine: '2.0L Turbo', fuel: 'Gasoline', mpg: '31', body: 'Sedan' },
    { name: 'Mercedes C-Class', type: 'Sedan', match: 92, price: 5000000, engine: '2.0L Turbo', fuel: 'Hybrid', mpg: '40', body: 'Sedan' },
    { name: 'Toyota RAV4', type: 'SUV', match: 90, price: 3500000, engine: '2.5L Hybrid', fuel: 'Hybrid', mpg: '41', body: 'SUV' },
    { name: 'Ford Mustang', type: 'Coupe', match: 80, price: 6500000, engine: '5.0L V8', fuel: 'Gasoline', mpg: '18', body: 'Coupe' },
  ];

  const [recommendations, setRecommendations] = useState([]);

  const handleGetRecommendations = () => {
    setIsLoading(true);
    setShowResults(false);

    // Simulate AI processing
    setTimeout(() => {
      const filtered = allVehicles.filter(v => {
        if (v.price > budget) return false;
        if (fuelType !== 'Any' && v.fuel !== fuelType) return false;
        if (bodyType !== 'Any' && v.body !== bodyType) return false;
        return true;
      }).map(v => ({
        ...v,
        match: Math.round(90 + Math.random() * 9) // Simulated match score
      }));

      // Sort by match score
      const finalResults = filtered.sort((a, b) => b.match - a.match);

      setRecommendations(finalResults);
      setIsLoading(false);
      setShowResults(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-white pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <Zap className="text-green-400" size={24} />
            <span className="text-green-400 font-black uppercase tracking-[0.2em] text-xs">Intelligence</span>
          </div>
          <h1 className="text-6xl font-black mb-4">AI Buying Assistant</h1>
          <p className="text-white/50 text-lg">Personalized vehicle recommendations based on your preferences</p>
        </motion.div>

        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-[40px] p-12 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border border-blue-500/20 backdrop-blur-xl mb-16"
        >
          <h2 className="text-2xl font-black mb-8">Your Preferences</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Budget Slider */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="text-white font-bold">Budget</label>
                <span className="text-green-400 font-black text-2xl">₹{(budget / 100000).toFixed(1)}L</span>
              </div>
              <input
                type="range"
                min="1660000"
                max="12450000"
                step="415000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-white/40 text-xs font-bold mt-2">
                <span>₹16.6L</span>
                <span>₹1.24Cr</span>
              </div>
            </div>

            {/* Fuel Type */}
            <div>
              <label className="text-white font-bold block mb-4">Fuel Type</label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white font-bold outline-none focus:border-blue-500/40 transition-all"
              >
                <option>Any</option>
                <option>Gasoline</option>
                <option>Electric</option>
                <option>Hybrid</option>
              </select>
            </div>

            {/* Body Type */}
            <div>
              <label className="text-white font-bold block mb-4">Body Type</label>
              <select
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white font-bold outline-none focus:border-blue-500/40 transition-all"
              >
                <option>Any</option>
                <option>Sedan</option>
                <option>SUV</option>
                <option>Coupe</option>
                <option>Hatchback</option>
              </select>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGetRecommendations}
            disabled={isLoading}
            className="mt-8 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-black rounded-full w-full hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader className="animate-spin" /> Analyzing 10,000+ data points...
              </>
            ) : (
              'Get AI Recommendations'
            )}
          </motion.button>
        </motion.div>

        {/* Recommendations */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-black mb-8">Best Matches for You</h2>
              {recommendations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {recommendations.map((vehicle, i) => (
                    <VehicleRecommendation key={i} vehicle={vehicle} index={i} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white/5 rounded-3xl border border-white/10">
                  <p className="text-xl text-gray-400">No exact matches found. Try adjusting your filters.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BuyingAssistant;