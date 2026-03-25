import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { Truck, Mail, Lock, Eye, EyeOff, AlertCircle, User } from 'lucide-react';
import { usePOMA, useReducedMotion } from '../poma/hooks';
import { scheduleAnimation } from '../poma/engine';
import { MotionIntents } from '../poma/intents';
import RacingBackground from '../components/RacingBackground';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();
    const reducedMotion = useReducedMotion();

    // POMA: Form card entrance
    const { ref: formRef } = usePOMA('REVEAL', { autoPlay: true, distance: 20 });

    // POMA: Error alert ref
    const errorRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            if (errorRef.current && !reducedMotion) {
                const intent = MotionIntents.ALERT;
                scheduleAnimation(errorRef.current, intent.keyframes(), {
                    duration: intent.duration,
                    easing: intent.easing,
                });
            }
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            if (errorRef.current && !reducedMotion) {
                const intent = MotionIntents.ALERT;
                scheduleAnimation(errorRef.current, intent.keyframes(), {
                    duration: intent.duration,
                    easing: intent.easing,
                });
            }
            return;
        }

        setLoading(true);

        const result = await register(email, password, name);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error);
            if (errorRef.current && !reducedMotion) {
                const intent = MotionIntents.ALERT;
                scheduleAnimation(errorRef.current, intent.keyframes(), {
                    duration: intent.duration,
                    easing: intent.easing,
                });
            }
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-6 relative overflow-hidden">
            {/* 3D Racing Background */}
            <RacingBackground />

            {/* Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f]/80 via-[#0a0a0f]/60 to-[#3d3d8e]/10 z-[1]" />

            <div
                ref={formRef}
                className="relative z-10 w-full max-w-md"
            >
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Truck className="text-[#3d3d8e]" size={40} />
                        <div className="text-left">
                            <h1 className="text-2xl font-black text-white uppercase">M.V.P.</h1>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Trans-Logistics</p>
                        </div>
                    </div>
                    <p className="text-gray-400 text-sm">Create your account to get started</p>
                </div>

                {/* Register Form */}
                <div className="bg-[#0f0f1a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div
                                ref={errorRef}
                                className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-start gap-3"
                                role="alert"
                            >
                                <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                                <p className="text-sm text-red-400">{error}</p>
                            </div>
                        )}

                        {/* Name Field */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#3d3d8e] transition-colors"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email Field */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#3d3d8e] transition-colors"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-12 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#3d3d8e] transition-colors"
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#3d3d8e] transition-colors"
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#3d3d8e] text-white font-bold py-3 rounded-lg hover:bg-[#5050b0] transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm active:scale-[0.97]"
                        >
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-[#0f0f1a] px-4 text-gray-500 tracking-wider">Or</span>
                        </div>
                    </div>

                    {/* Sign In Link */}
                    <p className="text-center text-sm text-gray-400">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#3d3d8e] hover:text-[#5050b0] font-semibold transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>

                {/* Back to Home */}
                <div className="text-center mt-6">
                    <Link to="/" className="text-sm text-gray-500 hover:text-white transition-colors">
                        ← Back to home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
