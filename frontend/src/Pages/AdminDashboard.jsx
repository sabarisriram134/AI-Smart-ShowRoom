import React, { useRef } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import FeaturePerformance from '../components/FeaturePerformance';
import { BarChart3, ShoppingCart, Zap, TrendingUp, Activity } from 'lucide-react';
import { usePOMA, usePOMAStagger, usePOMAReveal } from '../poma/hooks';

const AdminDashboard = () => {
  // POMA: Header entrance
  const { ref: headerRef } = usePOMA('REVEAL', { autoPlay: true, delay: 100, distance: 20 });

  // POMA: Stats cards stagger
  const { setRef: setCardRef } = usePOMAStagger(3, {
    intent: 'SCALE_IN',
    delay: 300,
    staggerMs: 120,
    distance: 20,
  });

  // POMA: Chart area scroll-reveal
  const { ref: chartRef } = usePOMAReveal({ intent: 'REVEAL', distance: 8 });

  // Stats Data
  const stats = [
    {
      label: "Active Tokens",
      value: "04",
      icon: Zap,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
      border: "border-yellow-400/20",
      gradient: "from-yellow-400/20 to-transparent"
    },
    {
      label: "Fleet Value",
      value: "₹2.4 Cr",
      icon: BarChart3,
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
      border: "border-cyan-400/20",
      gradient: "from-cyan-400/20 to-transparent"
    },
    {
      label: "Service Health",
      value: "98%",
      icon: Activity,
      color: "text-green-400",
      bg: "bg-green-400/10",
      border: "border-green-400/20",
      gradient: "from-green-400/20 to-transparent"
    },
  ];

  return (
    <div className="flex min-h-screen bg-background text-white selection:bg-primary/30 overflow-x-hidden font-sans">
      <Sidebar />

      <div className="flex-grow md:ml-64 transition-all duration-300 relative z-0">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Navbar />

          <main className="mt-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div ref={headerRef} className="mb-12 relative">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

              <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tight mb-2 leading-tight">
                CONTROL <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x">CENTER</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl font-light tracking-wide max-w-2xl">
                Welcome back, Elite Member. Your fleet performance metrics are optimized.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    ref={setCardRef(index)}
                    className={`glass-card relative overflow-hidden group border ${stat.border} hover:border-opacity-50 transition-all duration-300 hover:-translate-y-1`}
                  >
                    {/* Top Corner Icon */}
                    <div className={`absolute top-0 right-0 p-4 rounded-bl-3xl ${stat.bg} ${stat.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`}>
                      <Icon size={28} />
                    </div>

                    <div className="relative z-10 pt-4">
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-3">{stat.label}</p>
                      <h3 className="text-5xl font-black font-heading tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-gray-400 transition-all duration-300">
                        {stat.value}
                      </h3>
                    </div>

                    {/* Hover Gradient Glow */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                    {/* Bottom Line Indicator */}
                    <div className={`absolute bottom-0 left-0 w-0 h-1 bg-${stat.color.split('-')[1]}-400 group-hover:w-full transition-all duration-700 ease-out`} />
                  </div>
                );
              })}
            </div>

            {/* Feature Performance Section Integration */}
            <div className="mb-20">
              <FeaturePerformance />
            </div>

            {/* Analytics Chart Placeholder */}
            <div ref={chartRef} className="glass-card border border-white/5 min-h-[450px] flex flex-col items-center justify-center relative overflow-hidden group">
              {/* Animated Background Noise */}
              <div className="absolute inset-0 opacity-20 pointer-events-none z-0 mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-0" />

              <div className="text-center z-10 p-8 relative">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 border border-white/10 group-hover:border-primary/50 group-hover:shadow-[0_0_50px_rgba(99,102,241,0.2)]">
                  <TrendingUp size={48} className="text-gray-600 group-hover:text-primary transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-bold mb-3 font-heading">Predictive Analytics</h3>
                <div className="flex items-center justify-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                  <p className="text-gray-500 tracking-widest text-xs uppercase font-bold">System Initializing...</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
