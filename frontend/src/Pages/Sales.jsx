import React, { useState, useRef } from 'react';
import { TrendingUp, Filter, Search, MoreVertical, ArrowUpRight, Calendar, DollarSign, User, Loader } from 'lucide-react';
import { usePOMA, usePOMAStagger, usePOMAReveal } from '../poma/hooks';
import apiClient from '../api/appclient';

const SalesTable = ({ sales }) => {
  // POMA: Table scroll-reveal
  const { ref: tableRef } = usePOMAReveal({ intent: 'REVEAL', distance: 16 });

  // POMA: Row stagger (triggered with table reveal)
  const { setRef: setRowRef } = usePOMAStagger(sales.length, {
    intent: 'REVEAL',
    staggerMs: 50,
    scrollTriggered: true,
    distance: 8,
  });

  return (
    <div
      ref={tableRef}
      className="overflow-hidden rounded-[40px] border border-white/10 backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/2"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              {['Sale ID', 'Customer', 'Vehicle', 'Amount', 'Date', 'Status'].map((header) => (
                <th key={header} className="px-8 py-4 text-left text-xs font-black uppercase tracking-widest text-white/40">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sales.map((sale, i) => (
              <tr
                ref={setRowRef(i)}
                key={i}
                className="border-b border-white/5 hover:bg-white/5 transition-all group"
              >
                <td className="px-8 py-6 text-white font-bold">{sale._id?.slice(-6) || '...'}</td>
                <td className="px-8 py-6 font-bold text-white/80">{sale.customer_name || sale.customerId?.name || 'Customer'}</td>
                <td className="px-8 py-6 text-white/60 font-medium">{sale.vehicle_info || sale.vehicleId?.model || 'Vehicle'}</td>
                <td className="px-8 py-6">
                  <span className="text-xl font-black text-blue-400">₹{sale.sale_price?.toLocaleString('en-IN')}</span>
                </td>
                <td className="px-8 py-6 text-white/60 text-sm">{new Date(sale.createdAt || Date.now()).toLocaleDateString()}</td>
                <td className="px-8 py-6">
                  <span className={`px-4 py-2 rounded-full text-xs font-black uppercase ${(sale.status || 'pending').toLowerCase() === 'completed'
                      ? 'bg-green-500/20 text-green-300'
                      : 'bg-yellow-500/20 text-yellow-300'
                    }`}>
                    {sale.status || 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

};

const AddSaleModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    customer: '',
    vehicle: '',
    amount: '',
    status: 'Pending'
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await apiClient.post('/sales', {
        customer_name: formData.customer,
        vehicle_info: formData.vehicle,
        sale_price: formData.amount,
        status: formData.status
      });

      if (response.data.success || response.data.sale || response.data.message) {
        // If response structure varies, assume success if no error
        onAdd(response.data.sale || {
          ...formData,
          _id: 'new',
          customer_name: formData.customer,
          vehicle_info: formData.vehicle,
          sale_price: formData.amount
        });
        onClose();
      }
    } catch (error) {
      console.error("Failed to create sale:", error);
      alert("Failed to create sale");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1b1e] p-8 rounded-3xl w-full max-w-md border border-white/10">
        <h2 className="text-2xl font-bold mb-6 text-white">New Sale Record</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Customer Name</label>
            <input
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
              value={formData.customer}
              onChange={e => setFormData({ ...formData, customer: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Vehicle Model</label>
            <input
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
              value={formData.vehicle}
              onChange={e => setFormData({ ...formData, vehicle: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Amount (₹ INR)</label>
            <input
              required
              type="number"
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
              value={formData.amount}
              onChange={e => setFormData({ ...formData, amount: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Status</label>
            <select
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-blue-500"
              value={formData.status}
              onChange={e => setFormData({ ...formData, status: e.target.value })}
            >
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold transition-colors">Cancel</button>
            <button type="submit" className="flex-1 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold transition-colors">Add Record</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch Sales
  React.useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const response = await apiClient.get('/sales');
      if (response.data.sales) {
        setSales(response.data.sales);
      }
    } catch (error) {
      console.error("Error fetching sales:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredSales = sales.filter(s =>
    (s.customer_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.vehicle_info || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  // POMA: Header entrance
  const { ref: headerRef } = usePOMA('REVEAL', { autoPlay: true, distance: 20 });

  // POMA: Stats cards stagger
  const { setRef: setStatRef } = usePOMAStagger(3, {
    intent: 'REVEAL',
    delay: 100,
    staggerMs: 80,
    distance: 16,
  });

  // POMA: Filters entrance
  const { ref: filtersRef } = usePOMA('REVEAL', { autoPlay: true, delay: 200, distance: 16 });

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-blue-400" size={24} />
            <span className="text-blue-400 font-black uppercase tracking-[0.2em] text-xs">Sales Management</span>
          </div>
          <h1 className="text-6xl font-black mb-4">Sales Overview</h1>
          <p className="text-white/50 text-lg">Track all transactions and customer details</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { label: 'Total Sales', value: '₹2.4 Cr', change: '+15%', icon: DollarSign },
            { label: 'Transactions', value: '248', change: '+8%', icon: TrendingUp },
            { label: 'Average Deal', value: '₹32,40,000', change: '+5%', icon: ArrowUpRight }
          ].map((stat, i) => (
            <div
              key={i}
              ref={setStatRef(i)}
              className="p-8 rounded-[30px] bg-gradient-to-br from-white/5 to-white/2 border border-white/10 hover:border-blue-500/30 transition-all group"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">{stat.label}</p>
                  <p className="text-4xl font-black text-white">{stat.value}</p>
                </div>
                <stat.icon className="text-blue-400 opacity-50 group-hover:opacity-100 transition-opacity" size={32} />
              </div>
              <p className="text-green-400 text-sm font-bold">{stat.change} vs last month</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div
          ref={filtersRef}
          className="flex flex-wrap gap-4 mb-12"
        >
          <div className="flex-1 min-w-[300px] flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3 backdrop-blur-md">
            <Search className="text-white/40" size={20} />
            <input
              type="text"
              placeholder="Search sales..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-white placeholder-white/30 outline-none flex-1"
            />
          </div>
          <button
            className="flex items-center gap-2 px-6 py-3 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-300 font-bold hover:bg-blue-500/30 transition-all active:scale-[0.97]"
          >
            <Filter size={20} /> Filter
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-black rounded-full hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all active:scale-[0.97]"
          >
            New Sale
          </button>
        </div>

        {/* Sales Table */}
        {isLoading ? (
          <div className="flex justify-center p-20">
            <Loader className="animate-spin text-blue-500" />
          </div>
        ) : (
          <SalesTable sales={filteredSales} />
        )}

        {/* Modal */}
        {showModal && (
          <AddSaleModal
            onClose={() => setShowModal(false)}
            onAdd={(newSale) => setSales([newSale, ...sales])}
          />
        )}
      </div>
    </div>
  );
};

export default Sales;