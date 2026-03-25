import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertCircle, Zap, Target, BarChart3 } from 'lucide-react';

const PredictiveAnalytics = () => {
  const [timeframe, setTimeframe] = useState('month');

  const dashboardData = {
    topMetrics: [
      {
        title: 'Revenue',
        value: '₹2.4 Cr',
        change: '+12.5%',
        trend: 'up',
        icon: TrendingUp,
        color: '#c5a059',
      },
      {
        title: 'Sales',
        value: '187',
        change: '+8.2%',
        trend: 'up',
        icon: Zap,
        color: '#00D4FF',
      },
      {
        title: 'Avg Deal',
        value: '₹43.78 L',
        change: '-2.1%',
        trend: 'down',
        icon: TrendingDown,
        color: '#FF3333',
      },
      {
        title: 'Conversion',
        value: '28.5%',
        change: '+4.3%',
        trend: 'up',
        icon: Target,
        color: '#00FF41',
      },
    ],
    bestSellers: [
      { rank: 1, name: 'Tesla Model S', sold: 45, trend: '+15%', revenue: '₹4.1 Cr' },
      { rank: 2, name: 'BMW 3 Series', sold: 38, trend: '+8%', revenue: '₹1.42 Cr' },
      { rank: 3, name: 'Mercedes C63', sold: 32, trend: '+12%', revenue: '₹2.52 Cr' },
      { rank: 4, name: 'Porsche 911', sold: 28, trend: '+5%', revenue: '₹2.67 Cr' },
    ],
    slowMoving: [
      { name: 'Honda Civic', stock: 8, daysInInventory: 45, recommendation: 'Price Reduction' },
      { name: 'Toyota Camry', stock: 5, daysInInventory: 38, recommendation: 'Marketing Boost' },
      { name: 'Subaru Outback', stock: 3, daysInInventory: 52, recommendation: 'Aggressive Promotion' },
    ],
    predictions: [
      {
        title: 'Q2 Revenue Forecast',
        value: '₹2.66 Cr',
        confidence: '92%',
        insight: 'Expected growth in premium segment',
      },
      {
        title: 'Popular Model',
        value: 'Tesla Model Y',
        confidence: '88%',
        insight: 'Electric segment dominance continues',
      },
      {
        title: 'Optimal Pricing',
        value: '+8-12%',
        confidence: '85%',
        insight: 'Market can support price increases',
      },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#080808] to-[#0F0F0F] p-4 md:p-8 pt-24 md:pt-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-0"
        >
          <div>
            <h1 className="display-lg md:display-md text-white mb-2">Predictive Analytics</h1>
            <p className="text-luxury-gray">AI-driven business intelligence and forecasting</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {['week', 'month', 'year'].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`luxury-btn text-xs md:text-sm ${
                  timeframe === tf ? 'luxury-btn-primary' : 'luxury-btn-secondary'
                }`}
              >
                {tf.charAt(0).toUpperCase() + tf.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Top Metrics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {dashboardData.topMetrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div 
                key={idx} 
                variants={itemVariants} 
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="luxury-card p-6 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-luxury-gray text-sm font-bold mb-1">{metric.title}</p>
                    <p className="text-3xl font-black text-white leading-tight">{metric.value}</p>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <Icon style={{ color: metric.color }} size={32} className="flex-shrink-0 ml-2" />
                  </motion.div>
                </div>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className={`text-xs font-bold tracking-wider ${metric.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}
                >
                  {metric.trend === 'up' ? '↑' : '↓'} {metric.change}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Best Sellers */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 luxury-card p-8"
          >
            <h2 className="heading-lg text-white mb-8 flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <BarChart3 className="text-luxury-gold" size={28} />
              </motion.div>
              Best Selling Models
            </h2>
            <motion.div 
              className="space-y-4"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.08,
                  },
                },
              }}
              initial="hidden"
              animate="visible"
            >
              {dashboardData.bestSellers.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 8, transition: { duration: 0.2 } }}
                  className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all cursor-pointer"
                >
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="text-2xl font-black text-luxury-gold w-10 text-center"
                  >
                    #{item.rank}
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="font-bold text-white">{item.name}</h4>
                    <p className="text-xs text-luxury-gray">{item.sold} units sold</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-400">{item.trend}</p>
                    <p className="text-xs text-luxury-gray">{item.revenue}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Key Predictions */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="luxury-card-gold p-8"
          >
            <h2 className="heading-lg text-white mb-8">🤖 AI Predictions</h2>
            <motion.div 
              className="space-y-6"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
              initial="hidden"
              animate="visible"
            >
              {dashboardData.predictions.map((pred, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pb-6 border-b border-white/10 last:border-0 last:pb-0"
                >
                  <p className="text-xs text-luxury-gray font-bold uppercase tracking-wider mb-2">{pred.title}</p>
                  <p className="text-2xl font-black text-white mb-3">{pred.value}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-luxury-gray leading-relaxed flex-1">{pred.insight}</p>
                    <motion.span 
                      whileHover={{ scale: 1.1 }}
                      className="text-xs font-bold text-luxury-gold bg-luxury-gold/10 px-2 py-1 rounded-full ml-2 flex-shrink-0"
                    >
                      {pred.confidence}
                    </motion.span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Slow Moving Inventory & Recommendations */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="luxury-card p-8 mb-8"
        >
          <h2 className="heading-lg text-white mb-8 flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <AlertCircle className="text-yellow-500" size={28} />
            </motion.div>
            Stock Optimization Recommendations
          </h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            initial="hidden"
            animate="visible"
          >
            {dashboardData.slowMoving.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="border border-yellow-500/30 rounded-xl p-6 bg-yellow-500/5 hover:bg-yellow-500/10 cursor-pointer transition-all"
              >
                <h4 className="font-bold text-white text-lg mb-4">{item.name}</h4>
                <div className="space-y-3 mb-6 text-sm">
                  <p className="text-luxury-gray">
                    <span className="text-white font-bold block">{item.stock} units</span>
                    <span className="text-xs">in stock</span>
                  </p>
                  <p className="text-luxury-gray">
                    <span className="text-white font-bold block">{item.daysInInventory} days</span>
                    <span className="text-xs">in inventory</span>
                  </p>
                </div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/40 rounded-lg px-4 py-3 text-xs font-bold text-yellow-300 text-center cursor-pointer transition-all"
                >
                  🚀 {item.recommendation}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Insights Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ y: -2 }}
          className="luxury-card-gold p-8 text-center cursor-pointer"
        >
          <motion.p 
            className="text-luxury-gray text-sm leading-relaxed"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            📊 These insights are powered by <span className="text-luxury-gold font-bold">AI analysis</span> of your historical data, market trends, and customer behavior patterns.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;
