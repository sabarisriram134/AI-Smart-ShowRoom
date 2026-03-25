import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scale, Plus, X } from 'lucide-react';

const ComparisonChart = ({ vehicles }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-[40px] overflow-hidden border border-white/10 backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/2"
  >
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/10 bg-white/2">
            <th className="px-8 py-6 text-left text-xs font-black uppercase tracking-widest text-white/40">Features</th>
            {vehicles.map((v, i) => (
              <th key={i} className="px-8 py-6 text-center text-xs font-black uppercase tracking-widest text-white">
                {v.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            { label: 'Price', data: ['₹70.55L', '₹59.76L', '₹68.06L'] },
            { label: 'Horsepower', data: ['432', '382', '355'] },
            { label: 'Acceleration 0-60', data: ['3.1s', '4.2s', '5.1s'] },
            { label: 'Top Speed', data: ['149 mph', '155 mph', '143 mph'] },
            { label: 'Fuel Economy', data: ['N/A', '28 mpg', '26 mpg'] },
            { label: 'Warranty', data: ['8yr/100k', '3yr/36k', '4yr/50k'] }
          ].map((row, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
              <td className="px-8 py-4 font-bold text-white">{row.label}</td>
              {row.data.map((val, j) => (
                <td key={j} className="px-8 py-4 text-center font-bold text-white/80">{val}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </motion.div>
);

const ComparisionBoard = () => {
  const [selectedVehicles, setSelectedVehicles] = useState([
    { name: 'Tesla Model S', type: 'Electric' },
    { name: 'BMW M440i', type: 'Performance' },
    { name: 'Audi Q7', type: 'Luxury' }
  ]);

  const allVehicles = [
    { name: 'Tesla Model S', type: 'Electric' },
    { name: 'BMW M440i', type: 'Performance' },
    { name: 'Audi Q7', type: 'Luxury' },
    { name: 'Mercedes C-Class', type: 'Sedan' },
    { name: 'Toyota RAV4', type: 'SUV' }
  ];

  const addToComparison = (vehicle) => {
    if (selectedVehicles.length >= 4) return;
    if (selectedVehicles.some(v => v.name === vehicle.name)) return;
    setSelectedVehicles([...selectedVehicles, vehicle]);
  };

  const removeFromComparison = (index) => {
    const newVehicles = [...selectedVehicles];
    newVehicles.splice(index, 1);
    setSelectedVehicles(newVehicles);
  };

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
            <Scale className="text-purple-400" size={24} />
            <span className="text-purple-400 font-black uppercase tracking-[0.2em] text-xs">Comparison</span>
          </div>
          <h1 className="text-6xl font-black mb-4">Vehicle Comparison</h1>
          <p className="text-white/50 text-lg">Side-by-side comparison of specifications and features</p>
        </motion.div>

        {/* Selected Vehicles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-black mb-8">Selected Vehicles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {selectedVehicles.map((vehicle, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-[30px] bg-gradient-to-br from-white/5 to-white/2 border border-white/10 hover:border-purple-500/30 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Vehicle</p>
                    <p className="text-xl font-black text-white">{vehicle.name}</p>
                    <p className="text-white/50 font-medium">{vehicle.type}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => removeFromComparison(i)}
                    className="p-2 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-all"
                  >
                    <X size={18} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Comparison Table */}
        <ComparisonChart vehicles={selectedVehicles} />

        {/* Add More Vehicles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-black mb-8">Add More Vehicles</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {allVehicles.map((vehicle, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05 }}
                onClick={() => addToComparison(vehicle)}
                className="p-4 rounded-[20px] bg-gradient-to-br from-white/5 to-white/2 border border-white/10 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all text-center group"
              >
                <p className="text-white font-bold mb-1">{vehicle.name}</p>
                <p className="text-white/40 text-xs font-medium">{vehicle.type}</p>
                <Plus className="mx-auto mt-3 group-hover:text-purple-400 transition-colors" size={20} />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ComparisionBoard;