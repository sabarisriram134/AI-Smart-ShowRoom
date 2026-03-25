import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  ShoppingCart,
  Wrench,
  Ticket,
  Users,
  Settings,
  ChevronRight,
  Sparkles,
  Crown,
  TrendingUp,
  Menu
} from 'lucide-react';
import { usePOMA, usePOMAStagger } from '../poma/hooks';

import { useAuth } from '../Context/AuthContext';

const Sidebar = () => {
  const [isHovered, setIsHovered] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  // Listen for mobile menu toggle event
  React.useEffect(() => {
    const handleToggle = () => setIsMobileOpen(prev => !prev);
    window.addEventListener('toggle-sidebar', handleToggle);
    return () => window.removeEventListener('toggle-sidebar', handleToggle);
  }, []);

  const allItems = [
    { name: 'Dashboard', icon: BarChart3, path: '/dashboard', roles: ['admin', 'manager', 'salesperson', 'technician', 'customer'] },
    { name: 'Smart Advisor', icon: Sparkles, path: '/buying-assistant', roles: ['customer', 'admin'] }, // Admin can see for demo
    { name: 'Inventory', icon: Crown, path: '/inventory', roles: ['all'] },
    { name: 'Sales', icon: ShoppingCart, path: '/sales', roles: ['admin', 'manager', 'salesperson'] },
    { name: 'Service Queue', icon: Wrench, path: '/service-queue', roles: ['admin', 'manager', 'technician'] },
    { name: 'My Tickets', icon: Ticket, path: '/tickets', roles: ['customer'] },
    { name: 'All Tickets', icon: Ticket, path: '/tickets', roles: ['admin', 'manager', 'salesperson', 'technician'] },
    { name: 'Settings', icon: Settings, path: '/profile', roles: ['all'] }
  ];

  const items = allItems.filter(item => {
    if (!user) return false;
    if (item.roles.includes('all')) return true;
    return item.roles.includes(user.role || 'customer');
  });

  const isActive = (path) => location.pathname === path;

  // POMA: Sidebar slide-in entrance
  const { ref: sidebarRef } = usePOMA('NAVIGATE', { autoPlay: true, axis: 'X', distance: -40 });

  // POMA: Nav items stagger
  const { setRef: setNavRef } = usePOMAStagger(items.length, {
    intent: 'REVEAL',
    delay: 200,
    staggerMs: 40,
    axis: 'X',
    distance: -15,
  });

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        ref={sidebarRef}
        className="fixed left-0 top-0 h-screen w-64 glass border-r border-white/5 pt-20 z-40 overflow-y-auto hidden md:block"
      >
        <div className="px-6 py-8">
          <div className="mb-12">
            <p className="text-primary font-bold uppercase text-xs tracking-[0.2em] mb-2 pl-1">Menu</p>
            <h2 className="text-2xl font-heading font-black text-white tracking-tight">
              Navigation
            </h2>
          </div>

          <nav className="space-y-2">
            {items.map((item, index) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <Link to={item.path} key={item.path}>
                  <div
                    ref={setNavRef(index)}
                    onMouseEnter={() => setIsHovered(item.path)}
                    onMouseLeave={() => setIsHovered(null)}
                    className={`relative px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 group overflow-hidden ${active
                      ? 'bg-primary/20 border border-primary/30'
                      : 'hover:bg-white/5 border border-transparent hover:border-white/10'
                      }`}
                  >
                    {/* Hover Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent opacity-0 transition-opacity duration-300 ${isHovered === item.path && !active ? 'opacity-100' : ''}`} />

                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg transition-colors duration-300 ${active
                          ? 'bg-primary text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]'
                          : 'bg-white/5 text-gray-400 group-hover:text-primary group-hover:bg-white/10'
                          }`}>
                          <Icon size={20} strokeWidth={active ? 2.5 : 2} />
                        </div>
                        <span className={`font-medium transition-colors duration-300 ${active ? 'text-white font-bold' : 'text-gray-400 group-hover:text-white'
                          }`}>
                          {item.name}
                        </span>
                      </div>

                      {/* Active Indicator / Chevron */}
                      <div className={`transition-all duration-300 transform ${active || isHovered === item.path ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                        }`}>
                        <ChevronRight size={16} className={active ? 'text-primary' : 'text-gray-500'} />
                      </div>
                    </div>

                    {/* Active Bottom Line */}
                    {active && (
                      <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent" />
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-64 h-full glass border-r border-white/10 pt-8 bg-[#0A0B0D]"
            >
              <div className="px-6 pb-6 flex justify-between items-center border-b border-white/5 mb-4">
                <h2 className="text-xl font-heading font-black text-white tracking-tight">Navigation</h2>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 rounded-full hover:bg-white/10 text-white transition-colors"
                >
                  <ChevronRight size={20} className="rotate-180" />
                </button>
              </div>

              <div className="px-6 h-[calc(100vh-100px)] overflow-y-auto">
                <nav className="space-y-2">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);

                    return (
                      <Link to={item.path} key={item.path} onClick={() => setIsMobileOpen(false)}>
                        <div
                          className={`relative px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 group overflow-hidden ${active
                            ? 'bg-primary/20 border border-primary/30'
                            : 'hover:bg-white/5 border border-transparent hover:border-white/10'
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg transition-colors duration-300 ${active
                              ? 'bg-primary text-white'
                              : 'bg-white/5 text-gray-400 group-hover:text-primary'
                              }`}>
                              <Icon size={20} />
                            </div>
                            <span className={`font-medium ${active ? 'text-white' : 'text-gray-400'}`}>
                              {item.name}
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
