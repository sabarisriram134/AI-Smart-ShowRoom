import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Users, DollarSign, Zap, Award, Calendar, ArrowUpRight } from 'lucide-react';

const SalesBoard = () => {
  const [animatedValues, setAnimatedValues] = useState({
    sales: 0,
    revenue: 0,
    customers: 0,
    growth: 0,
  });

  // Animate numbers on load
  useEffect(() => {
    const targets = { sales: 1247, revenue: 45200000, customers: 8732, growth: 42 };
    const intervals = {};

    Object.keys(targets).forEach((key) => {
      let current = 0;
      intervals[key] = setInterval(() => {
        current += targets[key] / 50;
        if (current >= targets[key]) {
          current = targets[key];
          clearInterval(intervals[key]);
        }
        setAnimatedValues((prev) => ({ ...prev, [key]: Math.floor(current) }));
      }, 30);
    });

    return () => Object.values(intervals).forEach((interval) => clearInterval(interval));
  }, []);

  const metrics = [
    {
      title: 'Total Sales',
      value: animatedValues.sales,
      suffix: '+',
      icon: TrendingUp,
      gradient: 'from-blue-500 to-cyan-500',
      lightGradient: 'from-blue-500/20 to-cyan-500/20',
      trend: '+12.5%',
      textColor: 'text-blue-400',
    },
    {
      title: 'Total Revenue',
      value: `₹${(animatedValues.revenue / 1000000).toFixed(0)}M`,
      suffix: '',
      icon: DollarSign,
      gradient: 'from-emerald-500 to-teal-500',
      lightGradient: 'from-emerald-500/20 to-teal-500/20',
      trend: '+18.2%',
      textColor: 'text-emerald-400',
    },
    {
      title: 'Active Customers',
      value: animatedValues.customers,
      suffix: '+',
      icon: Users,
      gradient: 'from-purple-500 to-pink-500',
      lightGradient: 'from-purple-500/20 to-pink-500/20',
      trend: '+8.1%',
      textColor: 'text-purple-400',
    },
    {
      title: 'Growth Rate',
      value: animatedValues.growth,
      suffix: '%',
      icon: Zap,
      gradient: 'from-orange-500 to-red-500',
      lightGradient: 'from-orange-500/20 to-red-500/20',
      trend: '+5.3%',
      textColor: 'text-orange-400',
    },
  ];

  const performanceData = [
    { label: 'Premium Vehicles', value: 340, percentage: 27, color: 'from-blue-500 to-blue-600' },
    { label: 'Electric Models', value: 195, percentage: 16, color: 'from-green-500 to-emerald-600' },
    { label: 'Luxury Segment', value: 458, percentage: 37, color: 'from-purple-500 to-pink-600' },
    { label: 'Standard Models', value: 254, percentage: 20, color: 'from-orange-500 to-red-600' },
  ];

  const topSellers = [
    { rank: 1, name: 'Apex One', sales: 340, rev: '₹43.9Cr', trend: '+23%', icon: Award },
    { rank: 2, name: 'Zenith R', sales: 215, rev: '₹42.7Cr', trend: '+18%', icon: Target },
    { rank: 3, name: 'Lumina GT', sales: 198, rev: '₹15.2Cr', trend: '+15%', icon: Zap },
    { rank: 4, name: 'Vanguard X', sales: 494, rev: '₹54.9Cr', trend: '+31%', icon: TrendingUp },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative py-32 bg-gradient-to-b from-background via-surface/30 to-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-gradient-to-r from-primary/20 to-accent/10 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-gradient-to-l from-secondary/20 to-primary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/50 backdrop-blur-sm">
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Sales Analytics Dashboard</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-heading font-black mb-4 tracking-tight">
            PERFORMANCE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">METRICS</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real-time insights into our market dominance and customer satisfaction
          </p>
        </motion.div>

        {/* Key Metrics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ translateY: -8, transition: { duration: 0.3 } }}
                className={`group relative rounded-2xl border border-white/10 backdrop-blur-xl overflow-hidden bg-gradient-to-br ${metric.lightGradient}`}
              >
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${metric.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                {/* Content */}
                <div className="relative p-6 z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${metric.gradient} bg-opacity-10`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className={`text-sm font-bold flex items-center gap-1 ${metric.textColor}`}>
                      <ArrowUpRight className="w-4 h-4" />
                      {metric.trend}
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm uppercase tracking-widest mb-2 font-semibold">
                    {metric.title}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <h3 className="text-4xl md:text-5xl font-heading font-black tracking-tighter">
                      {typeof metric.value === 'string' ? metric.value : metric.value.toLocaleString()}
                    </h3>
                    {metric.suffix && <span className={`text-2xl font-bold ${metric.textColor}`}>{metric.suffix}</span>}
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                      className={`h-full bg-gradient-to-r ${metric.gradient} rounded-full`}
                    />
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-10 rounded-2xl blur transition-opacity duration-500 -z-10" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Sales Distribution & Top Sellers Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Sales Distribution */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 backdrop-blur-xl overflow-hidden bg-gradient-to-br from-white/5 to-white/0 p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-heading font-black mb-1">Sales Distribution</h3>
                <p className="text-gray-400 text-sm">By vehicle category</p>
              </div>
              <Calendar className="w-6 h-6 text-primary" />
            </div>

            <div className="space-y-6">
              {performanceData.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-sm font-bold uppercase tracking-widest text-gray-300">
                      {item.label}
                    </span>
                    <span className="text-lg font-black text-white">{item.value}</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2 + idx * 0.1, ease: 'easeOut' }}
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{item.percentage}% of total</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Top Sellers */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 backdrop-blur-xl overflow-hidden bg-gradient-to-br from-white/5 to-white/0 p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-heading font-black mb-1">Top Performers</h3>
                <p className="text-gray-400 text-sm">By revenue</p>
              </div>
              <Award className="w-6 h-6 text-accent" />
            </div>

            <div className="space-y-4">
              {topSellers.map((seller, idx) => {
                const SellerIcon = seller.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-white/5 to-white/0 border border-white/10 hover:from-white/10 hover:to-white/5 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/50 to-accent/50 flex items-center justify-center flex-shrink-0">
                      <SellerIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-white mb-1">{seller.name}</p>
                      <p className="text-xs text-gray-500">{seller.sales} sales • {seller.rev}</p>
                    </div>
                    <div className="text-right text-nowrap">
                      <p className="text-lg font-black text-white">#{seller.rank}</p>
                      <p className="text-xs text-emerald-400 font-bold">{seller.trend}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden p-8 md:p-12 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-white/10 backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-2">
                Average Deal Size
              </p>
              <p className="text-4xl font-heading font-black">₹36.24 L</p>
              <p className="text-sm text-emerald-400 mt-2 font-bold">+9.2% from last quarter</p>
            </div>
            <div className="border-x border-white/10">
              <p className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-2">
                Customer Satisfaction
              </p>
              <p className="text-4xl font-heading font-black">4.8/5.0</p>
              <p className="text-sm text-emerald-400 mt-2 font-bold">98% would recommend</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-2">
                Market Share
              </p>
              <p className="text-4xl font-heading font-black">31.2%</p>
              <p className="text-sm text-emerald-400 mt-2 font-bold">Leading in luxury segment</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SalesBoard;
