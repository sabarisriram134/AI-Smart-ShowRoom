import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { User, Sparkles, Car, Ticket, Calendar, ArrowRight } from 'lucide-react';
import { usePOMA, usePOMAStagger } from '../poma/hooks';
import { Link } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

const UserDashboard = () => {
    const { user } = useAuth();

    // POMA: Header entrance
    const { ref: headerRef } = usePOMA('REVEAL', { autoPlay: true, delay: 100, distance: 20 });

    // POMA: Cards stagger
    const { setRef: setCardRef } = usePOMAStagger(4, {
        intent: 'SCALE_IN',
        delay: 300,
        staggerMs: 100,
        distance: 20,
    });

    const actions = [
        {
            title: 'Smart Advisor',
            desc: 'Get AI recommendations for your next car',
            icon: Sparkles,
            link: '/buying-assistant',
            color: 'text-purple-400',
            bg: 'bg-purple-400/10',
            border: 'border-purple-400/20'
        },
        {
            title: 'Browse Inventory',
            desc: 'Explore our premium collection of vehicles',
            icon: Car,
            link: '/inventory',
            color: 'text-blue-400',
            bg: 'bg-blue-400/10',
            border: 'border-blue-400/20'
        },
        {
            title: 'My Bookings',
            desc: 'View your test drive bookings',
            icon: Calendar,
            link: '/tickets', // Maybe bookings? Or tickets.
            color: 'text-green-400',
            bg: 'bg-green-400/10',
            border: 'border-green-400/20'
        },
        {
            title: 'Support Tickets',
            desc: 'Track your inquiries and service requests',
            icon: Ticket,
            link: '/tickets',
            color: 'text-pink-400',
            bg: 'bg-pink-400/10',
            border: 'border-pink-400/20'
        }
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

                            <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tight mb-2">
                                Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">{user?.name}</span>
                            </h1>
                            <p className="text-gray-400 text-lg font-light tracking-wide max-w-2xl">
                                Your personal showroom dashboard. What would you like to do today?
                            </p>
                        </div>

                        {/* Quick Actions Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                            {actions.map((action, index) => {
                                const Icon = action.icon;
                                return (
                                    <Link to={action.link} key={index} className="block">
                                        <div
                                            ref={setCardRef(index)}
                                            className={`glass-card p-8 relative overflow-hidden group border ${action.border} hover:border-opacity-50 transition-all duration-300 hover:-translate-y-1 h-full`}
                                        >
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <div className={`p-3 rounded-xl w-fit mb-4 ${action.bg} ${action.color}`}>
                                                        <Icon size={24} />
                                                    </div>
                                                    <h3 className="text-2xl font-bold font-heading mb-2">{action.title}</h3>
                                                    <p className="text-gray-400">{action.desc}</p>
                                                </div>
                                                <div className="p-2 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                                                    <ArrowRight className="text-white" size={20} />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Recent Section (Placeholder) */}
                        <div className="glass-card p-8 border border-white/5 mx-auto max-w-4xl text-center">
                            <p className="text-gray-500 italic">No recent activity to display.</p>
                        </div>

                    </main>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
