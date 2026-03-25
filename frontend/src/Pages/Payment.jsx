import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Home, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';

const Payment = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState('processing'); // processing, success, failed

    useEffect(() => {
        // Simulate payment processing
        const timer = setTimeout(() => {
            setStatus('success');
            toast.success('Payment Successful!');
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="flex min-h-screen bg-background text-white font-sans">
            <Sidebar />
            <div className="flex-grow md:ml-64 relative z-0">
                <div className="container mx-auto px-4 py-6">
                    <Navbar />

                    <main className="mt-12 max-w-2xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="glass-card p-12 border border-white/10 flex flex-col items-center"
                        >
                            {status === 'processing' && (
                                <>
                                    <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6"></div>
                                    <h2 className="text-2xl font-bold mb-2">Processing Payment</h2>
                                    <p className="text-gray-400">Please do not close this window...</p>
                                </>
                            )}

                            {status === 'success' && (
                                <>
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6"
                                    >
                                        <CheckCircle size={48} />
                                    </motion.div>
                                    <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
                                    <p className="text-gray-400 mb-8 max-w-sm">
                                        Your test drive has been scheduled. A confirmation email has been sent to your registered address.
                                    </p>
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => navigate('/dashboard')}
                                            className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-all flex items-center gap-2"
                                        >
                                            <Home size={18} /> Dashboard
                                        </button>
                                        <button
                                            onClick={() => navigate('/tickets')}
                                            className="px-6 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/25 transition-all hover:scale-105 flex items-center gap-2"
                                        >
                                            <FileText size={18} /> View Ticket
                                        </button>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Payment;
