import React, { useState } from 'react';
import { X, Save, Upload } from 'lucide-react';
import apiClient from '../api/appclient';
import toast from 'react-hot-toast';

const AddCarModal = ({ onClose, onRefresh }) => {
    const [formData, setFormData] = useState({
        name: '',
        model: '',
        type: 'Sedan',
        price: '',
        range: '',
        speed: '',
        acceleration: '',
        image: '',
        category: 'Standard',
        status: 'available'
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Construct payload matching Schema
            const payload = {
                name: formData.name,
                model: formData.model,
                type: formData.type,
                price: Number(formData.price),
                specifications: {
                    range: formData.range,
                    speed: formData.speed,
                    acceleration: formData.acceleration,
                    // level, charging_time, etc can be added later
                },
                images: [formData.image], // Schema expects array
                category: formData.category.toLowerCase(),
                status: formData.status
            };

            await apiClient.post('/vehicles', payload);
            toast.success('Vehicle added successfully');
            onRefresh();
            onClose();
        } catch (error) {
            console.error('Error adding vehicle:', error);
            toast.error(error.response?.data?.message || 'Failed to add vehicle');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-[#0f0f1a] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#0f0f1a] z-10">
                    <h2 className="text-xl font-bold font-heading">Add New Vehicle</h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                                placeholder="e.g. Tesla Model S"
                                required
                            />
                        </div>
                        {/* Model */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Model</label>
                            <input
                                type="text"
                                name="model"
                                value={formData.model}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                                placeholder="e.g. Plaid"
                                required
                            />
                        </div>
                        {/* Type */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Type</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                            >
                                <option value="Sedan">Sedan</option>
                                <option value="SUV">SUV</option>
                                <option value="Sports">Sports</option>
                                <option value="EV">EV</option>
                                <option value="Hybrid">Hybrid</option>
                            </select>
                        </div>
                        {/* Price */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Price (₹)</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                                placeholder="e.g. 9100000"
                                required
                            />
                        </div>
                        {/* Category */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Category</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                            >
                                <option value="Standard">Standard</option>
                                <option value="Premium">Premium</option>
                                <option value="Luxury">Luxury</option>
                            </select>
                        </div>
                        {/* Status */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                            >
                                <option value="available">Available</option>
                                <option value="sold">Sold</option>
                                <option value="reserved">Reserved</option>
                            </select>
                        </div>
                        {/* Image URL */}
                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Image URL</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                                    placeholder="https://..."
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Specs */}
                    <div className="border-t border-white/10 pt-4">
                        <h3 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">Specifications</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <input
                                    type="text"
                                    name="range"
                                    value={formData.range}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm"
                                    placeholder="Range (e.g. 400 mi)"
                                />
                            </div>
                            <div>
                                <input
                                    type="text"
                                    name="speed"
                                    value={formData.speed}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm"
                                    placeholder="Top Speed (e.g. 200 mph)"
                                />
                            </div>
                            <div>
                                <input
                                    type="text"
                                    name="acceleration"
                                    value={formData.acceleration}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm"
                                    placeholder="0-60 (e.g. 2.1s)"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors font-bold text-sm"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2 rounded-lg bg-primary hover:bg-primary-dark transition-colors font-bold text-sm flex items-center gap-2"
                        >
                            {loading ? 'Saving...' : <><Save size={16} /> Save Vehicle</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCarModal;
