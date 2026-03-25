import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, CreditCard, ChevronLeft, CheckCircle, Car } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const Booking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    // Mock vehicle data (in a real app, fetch from API based on ID)
    const vehicle = {
        name: 'Tesla Model S Plaid',
        price: '₹91,30,000',
        image: 'https://images.unsplash.com/photo-1560958089-b8a63c500ef0?w=500&h=400&fit=crop',
    };

    const handleBooking = (e) => {
        e.preventDefault();
        setStep(2); // Move to payment confirmation
        setTimeout(() => {
            navigate('/payment');
        }, 1500);
    };

    return (
        <div className="flex min-h-screen bg-background text-white font-sans">
            <Sidebar />
            <div className="flex-grow md:ml-64 relative z-0">
                <div className="container mx-auto px-4 py-6">
                    <Navbar />

                    <main className="mt-8 max-w-4xl mx-auto">
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
                        >
                            <ChevronLeft size={20} /> Back
                        </button>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card p-8 border border-white/10"
                        >
                            <h1 className="text-3xl font-bold font-heading mb-6 flex items-center gap-3">
                                <Car className="text-primary" />
                                Book Your Test Drive
                            </h1>

                            <div className="flex flex-col md:flex-row gap-8">
                                <div className="w-full md:w-1/3">
                                    <div className="rounded-xl overflow-hidden mb-4">
                                        <img src={vehicle.image} alt={vehicle.name} className="w-full h-48 object-cover" />
                                    </div>
                                    <h3 className="text-xl font-bold">{vehicle.name}</h3>
                                    <p className="text-primary font-bold text-lg">{vehicle.price}</p>
                                </div>

                                <div className="w-full md:w-2/3">
                                    {step === 1 ? (
                                        <form onSubmit={handleBooking} className="space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm text-gray-400 mb-2">Preferred Date</label>
                                                    <div className="relative">
                                                        <Calendar className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
                                                        <input
                                                            type="date"
                                                            required
                                                            value={date}
                                                            onChange={(e) => setDate(e.target.value)}
                                                            className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-primary text-white"
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-sm text-gray-400 mb-2">Time Slot</label>
                                                    <select
                                                        required
                                                        value={time}
                                                        onChange={(e) => setTime(e.target.value)}
                                                        className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 focus:outline-none focus:border-primary text-white"
                                                    >
                                                        <option value="" className="bg-gray-900">Select Time</option>
                                                        <option value="10:00" className="bg-gray-900">10:00 AM</option>
                                                        <option value="14:00" className="bg-gray-900">02:00 PM</option>
                                                        <option value="16:00" className="bg-gray-900">04:00 PM</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
                                                <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                                                    <CreditCard size={18} /> Booking Fee
                                                </h4>
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-300">Reservation Amount (Refundable)</span>
                                                    <span className="font-bold">₹5,000</span>
                                                </div>
                                            </div>

                                            <button
                                                type="submit"
                                                className="w-full btn-primary py-4 text-lg font-bold shadow-lg shadow-primary/25"
                                            >
                                                Proceed to Payment
                                            </button>
                                        </form>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4"
                                            >
                                                <CheckCircle className="text-white w-8 h-8" />
                                            </motion.div>
                                            <h3 className="text-2xl font-bold mb-2">Booking Initiated</h3>
                                            <p className="text-gray-400">Redirecting to secure payment gateway...</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Booking;
