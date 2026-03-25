import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../Context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import apiClient from '../api/appclient';
import { Ticket, Plus, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { usePOMA, usePOMAStagger, useReducedMotion } from '../poma/hooks';
import { scheduleAnimation } from '../poma/engine';
import { MotionIntents } from '../poma/intents';

const Tickets = () => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    category: 'other',
    priority: 'medium',
  });
  const reducedMotion = useReducedMotion();
  const formRef = useRef(null);

  // POMA: Header entrance
  const { ref: headerRef } = usePOMA('REVEAL', { autoPlay: true, delay: 100, distance: 16 });

  useEffect(() => {
    fetchTickets();
  }, []);

  // POMA: Animate form reveal when toggled
  useEffect(() => {
    if (showCreateForm && formRef.current && !reducedMotion) {
      const intent = MotionIntents.REVEAL;
      scheduleAnimation(formRef.current, intent.keyframes('Y', 12), {
        duration: intent.duration,
        easing: intent.easing,
      });
    }
  }, [showCreateForm, reducedMotion]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/tickets');
      if (response.data.success) {
        setTickets(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // POMA: Validate required fields with shake feedback
    const subjectInput = e.target.querySelector('[name="subject"]');
    const descInput = e.target.querySelector('[name="description"]');

    if (!formData.subject.trim() && subjectInput && !reducedMotion) {
      const shake = MotionIntents.SHAKE;
      scheduleAnimation(subjectInput, shake.keyframes(), {
        duration: shake.duration, easing: shake.easing,
      });
      return;
    }

    try {
      const response = await apiClient.post('/tickets', {
        customer_id: user?.id,
        ...formData,
      });

      if (response.data.success) {
        toast.success('Ticket created successfully');
        setShowCreateForm(false);
        setFormData({
          subject: '',
          description: '',
          category: 'other',
          priority: 'medium',
        });
        fetchTickets();
      }
    } catch (error) {
      toast.error('Failed to create ticket');

      // POMA: Shake the submit button on error
      const submitBtn = e.target.querySelector('[type="submit"]');
      if (submitBtn && !reducedMotion) {
        const shake = MotionIntents.SHAKE;
        scheduleAnimation(submitBtn, shake.keyframes(), {
          duration: shake.duration, easing: shake.easing,
        });
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved':
      case 'closed':
        return <CheckCircle className="text-green-400" size={20} />;
      case 'in_progress':
        return <Clock className="text-blue-400" size={20} />;
      case 'open':
        return <AlertCircle className="text-yellow-400" size={20} />;
      default:
        return <Ticket className="text-gray-400" size={20} />;
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-red-500/20 text-red-400',
      medium: 'bg-yellow-500/20 text-yellow-400',
      low: 'bg-green-500/20 text-green-400',
    };
    return colors[priority] || colors.medium;
  };

  // POMA: Ticket list stagger
  const { setRef: setTicketRef } = usePOMAStagger(tickets.length, {
    intent: 'REVEAL',
    staggerMs: 60,
    delay: 100,
    distance: 10,
  });

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8 md:ml-64">
          {/* Header */}
          <div ref={headerRef} className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2 font-heading">Support Tickets</h1>
              <p className="text-gray-400">Manage your support requests</p>
            </div>
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all active:scale-[0.97]"
            >
              <Plus size={20} />
              New Ticket
            </button>
          </div>

          {/* Create Form */}
          {showCreateForm && (
            <div ref={formRef} className="glass-card mb-8">
              <h2 className="text-xl font-bold mb-6 font-heading">Create New Ticket</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Brief description of the issue"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary transition-colors"
                    rows="4"
                    placeholder="Detailed description of your issue..."
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      required
                    >
                      <option value="sales_inquiry">Sales Inquiry</option>
                      <option value="service">Service Request</option>
                      <option value="complaint">Complaint</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Priority
                    </label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      required
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all active:scale-[0.97]"
                  >
                    Submit Ticket
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="px-6 py-3 bg-white/5 border border-white/10 text-gray-300 font-bold rounded-xl hover:bg-white/10 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Tickets List */}
          <div className="glass-card">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : tickets.length === 0 ? (
              <div className="text-center py-12">
                <Ticket className="mx-auto text-gray-500 mb-4" size={48} />
                <h3 className="text-xl font-bold mb-2 font-heading">No Tickets Yet</h3>
                <p className="text-gray-400 mb-4">Create your first support ticket</p>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all active:scale-[0.97]"
                >
                  <Plus size={20} />
                  Create Ticket
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {tickets.map((ticket, index) => (
                  <div
                    key={ticket._id}
                    ref={setTicketRef(index)}
                    className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-primary/30 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(ticket.status)}
                        <div>
                          <h3 className="font-bold">{ticket.subject}</h3>
                          <p className="text-sm text-gray-400">{ticket.ticket_id}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                          {ticket.priority}
                        </span>
                        <span className="px-2 py-1 rounded text-xs font-medium bg-white/5 text-gray-300">
                          {ticket.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-3">{ticket.description}</p>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Category: {ticket.category.replace('_', ' ')}</span>
                      <span>•</span>
                      <span>{new Date(ticket.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Tickets;