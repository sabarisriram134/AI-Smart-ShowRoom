import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Settings, LogOut, Search } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';

const PremiumNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0A0B0D]/90 backdrop-blur-xl border-b border-white/10 py-4' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          whileHover={{ rotate: 12 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
            S
          </div>
          <div>
            <span className="text-white font-black text-xl tracking-tighter">SmartShowroom</span>
            <p className="text-[10px] text-blue-400 font-bold tracking-[0.2em]">AI POWERED</p>
          </div>
        </motion.div>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3 backdrop-blur-md hover:border-white/20 transition-all group">
          <Search className="text-white/40 group-hover:text-white/60 transition-colors" size={18} />
          <input 
            type="text"
            placeholder="Search vehicles, services..."
            className="bg-transparent text-white placeholder-white/30 text-sm font-medium outline-none w-48"
          />
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative text-white/60 hover:text-white transition-colors"
          >
            <Bell size={22} />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
          </motion.button>

          <div className="relative">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-full hover:bg-white/5 transition-all border border-white/10 hover:border-white/20"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <span className="text-sm font-bold text-white hidden sm:block">{user?.name || 'User'}</span>
            </motion.button>

            <AnimatePresence>
              {showDropdown && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-12 w-48 bg-[#0A0B0D] border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden"
                >
                  <div className="p-4 border-b border-white/5">
                    <p className="text-white font-bold text-sm">{user?.email}</p>
                    <p className="text-white/40 text-xs font-medium">Account</p>
                  </div>
                  <button className="w-full px-4 py-3 text-left text-white/60 hover:text-white hover:bg-white/5 transition-all flex items-center gap-3 font-medium">
                    <Settings size={16} /> Settings
                  </button>
                  <button 
                    onClick={logout}
                    className="w-full px-4 py-3 text-left text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all flex items-center gap-3 font-medium border-t border-white/5"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default PremiumNav;
