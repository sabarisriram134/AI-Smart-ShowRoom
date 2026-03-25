import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Play } from 'lucide-react';

const CarShowcase = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const cars = [
    {
      id: 1,
      name: 'Apex One',
      subtitle: 'Ultimate Sedan',
      price: '₹1,29,48,000',
      image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=1200&q=80&auto=format',
      video: 'https://videos.unsplash.com/video-1504-play?w=1200',
      specs: { power: '550 HP', torque: '750 Nm', acceleration: '3.8s' },
      color: 'text-blue-400',
      bgGradient: 'from-blue-500/20 to-purple-500/20',
    },
    {
      id: 2,
      name: 'Lumina GT',
      subtitle: 'Electric Performance',
      price: '₹76,77,500',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=80&auto=format',
      video: 'https://videos.unsplash.com/video-1503-play?w=1200',
      specs: { power: '680 HP', torque: '900 Nm', acceleration: '3.2s' },
      color: 'text-cyan-400',
      bgGradient: 'from-cyan-500/20 to-blue-500/20',
    },
    {
      id: 3,
      name: 'Vanguard X',
      subtitle: 'Luxury Command',
      price: '₹1,11,22,000',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80&auto=format',
      video: 'https://videos.unsplash.com/video-1502-play?w=1200',
      specs: { power: '625 HP', torque: '820 Nm', acceleration: '3.5s' },
      color: 'text-purple-400',
      bgGradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      id: 4,
      name: 'Zenith R',
      subtitle: 'Hypercar Elite',
      price: '₹20,33,50,000',
      image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80&auto=format',
      video: 'https://videos.unsplash.com/video-1501-play?w=1200',
      specs: { power: '1000 HP', torque: '1200 Nm', acceleration: '2.5s' },
      color: 'text-yellow-400',
      bgGradient: 'from-yellow-500/20 to-orange-500/20',
    },
  ];

  // Autoplay effect
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % cars.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay, cars.length]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + cars.length) % cars.length);
    setAutoplay(false);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % cars.length);
    setAutoplay(false);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    if (touchStartX.current - touchEndX.current > 75) {
      handleNext();
    } else if (touchEndX.current - touchStartX.current > 75) {
      handlePrev();
    }
  };

  const handleCarClick = (e) => {
    // Only navigate if not clicking on navigation buttons
    if (!e.currentTarget.classList.contains('nav-button')) {
      navigate('/login');
    }
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const carVariants = {
    hidden: { scale: 0.8, rotateY: 45, opacity: 0 },
    visible: {
      scale: 1,
      rotateY: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
    exit: { scale: 0.8, rotateY: -45, opacity: 0 },
  };

  const specsVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.2 + i * 0.1, duration: 0.5 },
    }),
  };

  const currentCar = cars[currentIndex];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-surface/50 to-background py-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 right-1/4 w-96 h-96 bg-gradient-to-br ${currentCar.bgGradient} rounded-full blur-3xl opacity-40 animate-float`} />
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-3xl opacity-30 animate-float-reverse" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Car Visual with Slider */}
          <div className="relative h-full flex flex-col justify-center">
            <div
              className="relative w-full aspect-square rounded-3xl overflow-hidden cursor-pointer bg-black/50 backdrop-blur-xl border border-white/10 transition-all hover:border-white/30 group"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onClick={handleCarClick}
            >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/40 to-black pointer-events-none z-10" />

              {/* Car Image Slider */}
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <motion.img
                    src={currentCar.image}
                    alt={currentCar.name}
                    className="w-full h-full object-cover"
                    variants={carVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Play Button Overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <motion.div
                  className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Play className="w-10 h-10 text-primary fill-primary" />
                </motion.div>
                <div className="absolute text-center text-white/60 text-sm font-medium">Click to Explore</div>
              </motion.div>

              {/* 3D Perspective Effect */}
              <div className="absolute top-4 right-4 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/10 z-20">
                <p className="text-xs font-bold text-primary uppercase tracking-widest">
                  {currentIndex + 1} of {cars.length}
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8 relative z-20">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrev}
                className="nav-button w-14 h-14 rounded-full bg-primary/10 border border-primary hover:bg-primary hover:text-black transition-all flex items-center justify-center group"
              >
                <ChevronLeft className="w-6 h-6 group-hover:scale-125 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                className="nav-button w-14 h-14 rounded-full bg-primary/10 border border-primary hover:bg-primary hover:text-black transition-all flex items-center justify-center group"
              >
                <ChevronRight className="w-6 h-6 group-hover:scale-125 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setAutoplay(!autoplay)}
                className="nav-button ml-auto px-6 h-14 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all text-xs font-bold uppercase tracking-widest"
              >
                {autoplay ? 'Pause' : 'Resume'}
              </motion.button>
            </div>

            {/* Slide Indicators */}
            <div className="flex gap-2 mt-6 justify-start">
              {cars.map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                    setAutoplay(false);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'bg-primary w-8'
                      : 'bg-white/20 hover:bg-white/40 w-2'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>

          {/* Right: Car Details */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 cursor-pointer"
            onClick={handleCarClick}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/50 backdrop-blur-sm"
            >
              <span className={`text-sm font-bold uppercase tracking-widest ${currentCar.color}`}>
                Featured Model
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h2
              variants={specsVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="text-5xl md:text-6xl font-heading font-black mb-2 tracking-tight leading-tight"
            >
              {currentCar.name}
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              variants={specsVariants}
              initial="hidden"
              animate="visible"
              custom={1}
              className={`text-2xl font-bold ${currentCar.color} mb-6`}
            >
              {currentCar.subtitle}
            </motion.p>

            {/* Price */}
            <motion.div
              variants={specsVariants}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mb-8"
            >
              <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">Starting From</p>
              <p className="text-4xl font-bold text-white">{currentCar.price}</p>
            </motion.div>

            {/* Specs */}
            <motion.div
              variants={specsVariants}
              initial="hidden"
              animate="visible"
              custom={3}
              className="grid grid-cols-3 gap-4 mb-12 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-md"
            >
              {Object.entries(currentCar.specs).map(([key, value], idx) => (
                <div key={idx} className="text-center">
                  <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">
                    {key === 'power' && 'Power'}
                    {key === 'torque' && 'Torque'}
                    {key === 'acceleration' && '0-100 KM/H'}
                  </p>
                  <p className={`text-xl font-bold ${currentCar.color}`}>{value}</p>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={specsVariants}
              initial="hidden"
              animate="visible"
              custom={4}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: `0 0 30px rgba(99, 102, 241, 0.5)` }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCarClick}
                className={`px-10 py-4 rounded-full font-bold text-lg uppercase tracking-wide transition-all ${currentCar.color} bg-white text-black hover:shadow-2xl`}
              >
                Explore More
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCarClick}
                className="px-10 py-4 rounded-full font-bold text-lg uppercase tracking-wide border-2 border-white/30 hover:bg-white/10 transition-all"
              >
                Test Drive
              </motion.button>
            </motion.div>

            {/* Touch Hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 1 }}
              className="text-xs text-gray-500 mt-6 text-center"
            >
              ← Swipe or use arrows to explore more vehicles →
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CarShowcase;
