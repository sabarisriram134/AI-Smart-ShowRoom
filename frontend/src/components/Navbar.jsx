import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';
import { Bell, Search, User, LogOut, Settings, ChevronLeft } from 'lucide-react';
import { usePOMA } from '../poma/hooks';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [showDropdown, setShowDropdown] = useState(false);

  // POMA: Navbar slide-down entrance
  const { ref: navRef } = usePOMA('REVEAL', { autoPlay: true, delay: 100, distance: -20 });

  return (
    <nav ref={navRef} className="glass sticky top-0 z-30 px-6 py-4 flex items-center justify-between mb-8 mx-4 mt-4 rounded-2xl border border-white/10">
      <div className="flex items-center gap-6">
        <div className="hidden md:block">
          <h1 className="text-2xl font-heading font-black tracking-tighter bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
            SmartShowroom
          </h1>
        </div>

        {/* Back Button (Visible on non-dashboard pages) */}
        {window.location.pathname !== '/' && window.location.pathname !== '/dashboard' && (
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"
          >
            <ChevronLeft size={16} /> <span className="text-sm font-bold">Back</span>
          </button>
        )}

        {/* Search Bar */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search inventory, sales..."
            className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 w-64 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm text-gray-200 placeholder-gray-500 transition-all focus:w-80"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg"
          onClick={() => window.dispatchEvent(new Event('toggle-sidebar'))}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors group">
          <Bell className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full animate-pulse"></span>
        </button>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white">{user?.name || 'Commander'}</p>
              <p className="text-xs text-primary">{user?.role || 'Admin'}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px]">
              <div className="w-full h-full rounded-full bg-surface flex items-center justify-center">
                <span className="font-bold text-lg text-white">{user?.name?.charAt(0) || 'C'}</span>
              </div>
            </div>
          </button>

          {/* Dropdown */}
          {showDropdown && (
            <div className="absolute right-0 top-14 w-56 glass-card border border-white/10 p-2 poma-enter z-50">
              <div className="px-3 py-2 border-b border-white/5 mb-2">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Account</p>
              </div>
              <Link
                to="/profile"
                className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors group"
                onClick={() => setShowDropdown(false)}
              >
                <User className="w-4 h-4 group-hover:text-primary transition-colors" />
                <span>Profile</span>
              </Link>
              <Link
                to="/settings"
                className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors group"
                onClick={() => setShowDropdown(false)}
              >
                <Settings className="w-4 h-4 group-hover:text-primary transition-colors" />
                <span>Settings</span>
              </Link>
              <div className="h-[1px] bg-white/5 my-2" />
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors group"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
