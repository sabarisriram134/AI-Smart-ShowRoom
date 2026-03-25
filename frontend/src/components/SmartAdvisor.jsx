import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Heart, DollarSign, Gauge, Fuel, ChevronRight } from 'lucide-react';

const SmartAdvisor = () => {
  const videoRef = useRef(null);
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    budget: 4150000, // ₹41.5L
    usage: 'daily',
    style: 'sport',
    features: [],
    mileage: 15000,
  });
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const budgetRanges = [
    { id: 'budget', label: '₹24.9L - ₹41.5L', min: 2490000, max: 4150000 },
    { id: 'mid', label: '₹41.5L - ₹83L', min: 4150000, max: 8300000 },
    { id: 'premium', label: '₹83L - ₹1.66Cr', min: 8300000, max: 16600000 },
    { id: 'luxury', label: '₹1.66Cr+', min: 16600000, max: 41500000 },
  ];

  const usagePatterns = [
    { id: 'daily', label: 'Daily Commute', icon: '🚗' },
    { id: 'weekend', label: 'Weekend Drives', icon: '🏎️' },
    { id: 'family', label: 'Family Travel', icon: '👨‍👩‍👧‍👦' },
    { id: 'business', label: 'Business', icon: '💼' },
  ];

  const stylePreferences = [
    { id: 'sport', label: 'Sport', description: 'Performance & Speed' },
    { id: 'luxury', label: 'Luxury', description: 'Comfort & Elegance' },
    { id: 'suv', label: 'SUV', description: 'Space & Power' },
    { id: 'electric', label: 'Electric', description: 'Eco-Friendly' },
  ];

  const premiumFeatures = [
    { id: 'autopilot', label: 'Advanced Autopilot', icon: Gauge },
    { id: 'panoroof', label: 'Panoramic Roof', icon: '🌅' },
    { id: 'leather', label: 'Premium Leather', icon: '🛋️' },
    { id: 'sound', label: 'Surround Sound', icon: '🔊' },
    { id: 'seats', label: 'Heated Seats', icon: '🔥' },
    { id: 'heads', label: 'Heads-Up Display', icon: '📡' },
  ];

  const recommendedCars = [
    {
      id: 1,
      name: 'Tesla Model S Plaid',
      category: 'Electric Sport',
      price: 9130000, // ₹91.3L
      image: 'https://images.unsplash.com/photo-1560958089-b8a63c500ef0?w=500&h=400&fit=crop',
      match: 92,
      specs: { 0: '2.1s', range: '405 mi', power: '1,020 hp' },
      limited: true,
    },
    {
      id: 2,
      name: 'BMW M5 Competition',
      category: 'Luxury Sport',
      price: 9960000, // ₹99.6L
      image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=400&fit=crop',
      match: 88,
      specs: { 0: '3.0s', range: '450 mi', power: '625 hp' },
    },
    {
      id: 3,
      name: 'Mercedes-AMG C63',
      category: 'Premium Performance',
      price: 7885000, // ₹78.85L
      image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=500&h=400&fit=crop',
      match: 85,
      specs: { 0: '3.4s', range: '400 mi', power: '503 hp' },
      limited: true,
    },
    {
      id: 4,
      name: 'Porsche 911 Carrera',
      category: 'Legendary Sport',
      price: 9545000, // ₹95.45L
      image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=500&h=400&fit=crop',
      match: 82,
      specs: { 0: '3.5s', range: '380 mi', power: '443 hp' },
    },
  ];

  const handleAIRecommendation = async () => {
    setLoading(true);
    // Simulate AI recommendation delay
    setTimeout(() => {
      setRecommendations(recommendedCars.sort(() => Math.random() - 0.5).slice(0, 3));
      setStep(4);
      setLoading(false);
    }, 2000);
  };

  const steps = [
    {
      title: 'Welcome to Smart Advisor',
      subtitle: 'Let AI find your perfect vehicle',
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mb-8 text-6xl">✨</div>
          <p className="text-luxury-gray text-lg mb-6">
            Our AI analyzes thousands of vehicles to match your lifestyle perfectly.
          </p>
          <button
            onClick={() => setStep(1)}
            className="luxury-btn luxury-btn-primary text-lg px-8 py-3"
          >
            Get Started <ChevronRight className="inline ml-2" size={20} />
          </button>
        </motion.div>
      ),
    },
    {
      title: 'What\'s Your Budget?',
      subtitle: 'Select your price range',
      content: (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {budgetRanges.map((range) => (
              <motion.button
                key={range.id}
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  setFormData({ ...formData, budget: range.min });
                  setStep(2);
                }}
                className={`luxury-card p-6 text-left transition-all ${formData.budget === range.min ? 'luxury-card-gold' : ''
                  }`}
              >
                <DollarSign className="text-luxury-gold mb-2" size={24} />
                <p className="font-bold text-white">{range.label}</p>
              </motion.button>
            ))}
          </div>
          <div className="mt-6 p-4 luxury-card">
            <input
              type="range"
              min="2490000"
              max="41500000"
              step="830000"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: parseInt(e.target.value) })}
              className="w-full accent-luxury-gold"
            />
            <p className="text-center text-luxury-gold font-bold mt-4">₹{formData.budget.toLocaleString('en-IN')}</p>
          </div>
        </motion.div>
      ),
    },
    {
      title: 'How Do You Drive?',
      subtitle: 'Select your primary use',
      content: (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {usagePatterns.map((pattern) => (
              <motion.button
                key={pattern.id}
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  setFormData({ ...formData, usage: pattern.id });
                  setStep(3);
                }}
                className={`luxury-card p-6 text-center transition-all ${formData.usage === pattern.id ? 'luxury-card-gold' : ''
                  }`}
              >
                <div className="text-4xl mb-3">{pattern.icon}</div>
                <p className="font-bold text-white">{pattern.label}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      ),
    },
    {
      title: 'What\'s Your Style?',
      subtitle: 'Choose your preferred category',
      content: (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {stylePreferences.map((style) => (
              <motion.button
                key={style.id}
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  setFormData({ ...formData, style: style.id });
                  handleAIRecommendation();
                }}
                className={`luxury-card p-6 text-left transition-all ${formData.style === style.id ? 'luxury-card-gold' : ''
                  }`}
              >
                <p className="font-black text-lg text-luxury-gold mb-1">{style.label}</p>
                <p className="text-sm text-luxury-gray">{style.description}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      ),
    },
    {
      title: 'AI-Powered Recommendations',
      subtitle: 'Your perfect matches',
      content: (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="relative w-16 h-16 mb-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 border-2 border-transparent border-t-luxury-gold rounded-full"
                />
              </div>
              <p className="text-luxury-gray">Analyzing preferences...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {recommendations.map((car) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="luxury-card overflow-hidden hover:luxury-card-gold transition-all"
                >
                  {/* Car Image */}
                  <div className="w-full h-40 bg-gradient-to-br from-white/10 to-white/5 overflow-hidden mb-4">
                    <motion.img
                      src={car.image}
                      alt={car.name}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="px-6 pb-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-black text-white">{car.name}</h4>
                        <p className="text-sm text-luxury-gray">{car.category}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="text-luxury-gold" size={20} />
                          <span className="text-xl font-black text-luxury-gold">{car.match}%</span>
                        </div>
                        <p className="text-lg font-black text-white">₹{car.price.toLocaleString('en-IN')}</p>
                        {car.limited && (
                          <p className="text-xs text-luxury-gold font-bold mt-1">LIMITED EDITION</p>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      {Object.entries(car.specs).map(([key, val]) => (
                        <div key={key} className="bg-white/5 rounded p-2 text-center">
                          <p className="text-luxury-gray text-xs mb-1">{key === '0' ? '0-60' : key.toUpperCase()}</p>
                          <p className="font-bold text-white">{val}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      ),
    },
  ];

  const currentStep = steps[step];

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#080808] to-[#0F0F0F] overflow-hidden pt-24 md:pt-20 px-4 md:px-8">
      {/* Video Background Layer */}
      <div className="absolute inset-0 opacity-20">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#0F0F0F]" />
      </div>

      <div className="relative z-10 py-12 md:py-20">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 mb-4 flex-wrap">
              <Sparkles className="text-luxury-gold" size={28} />
              <span className="text-xs md:text-sm font-black text-luxury-gold space-accent tracking-[0.2em]">
                AI ADVISOR
              </span>
            </div>
            <h2 className="display-lg md:display-lg text-white mb-2">{currentStep.title}</h2>
            <p className="text-base md:text-lg text-luxury-gray">{currentStep.subtitle}</p>
          </motion.div>

          {/* Step Indicator */}
          <div className="flex gap-2 mb-12 justify-center">
            {steps.map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{
                  scale: i === step ? 1.2 : 1,
                  opacity: i <= step ? 1 : 0.3,
                }}
                className={`h-3 rounded-full ${i <= step ? 'bg-luxury-gold' : 'bg-white/20'}`}
                style={{
                  width: i === step ? '40px' : '12px',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="luxury-card p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep.content}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          {step > 0 && step < 4 && (
            <button
              onClick={() => setStep(step - 1)}
              className="mt-6 text-luxury-gray hover:text-luxury-gold transition-colors"
            >
              ← Go Back
            </button>
          )}

          {step === 4 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setStep(0)}
              className="w-full mt-6 luxury-btn luxury-btn-secondary"
            >
              Start Over
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
};

export default SmartAdvisor;
