import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Shield, BarChart3, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import CarShowcase from '../components/CarShowcase';
import SalesBoard from '../components/SalesBoard';
import VideoHero from '../components/VideoHero';
import { usePOMAStagger, usePOMAReveal, usePOMA } from '../poma/hooks';
import '../styles/HomePage.css';
import '../styles/VideoHero.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // POMA: Hero content stagger
  const { setRef: setHeroRef } = usePOMAStagger(4, {
    intent: 'REVEAL',
    delay: 100,
    staggerMs: 120,
    distance: 30,
  });

  const slides = [
    {
      id: 1,
      title: 'Smart Gravity. A new standard for the uncompromising SUV.',
      description: 'Experience luxury SUV redefined.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
      link: 'Explore',
      model: 'Gravity'
    },
    {
      id: 2,
      title: 'Smart Gravity. Engineered for life, and for safety.',
      description: 'Advanced safety technology.',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&h=600&fit=crop',
      link: 'Explore',
      model: 'Gravity'
    },
    {
      id: 3,
      title: 'Smart Air Pure. Range, performance, efficiency, and space.',
      description: 'The perfect balance.',
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c3cababb4?w=1200&h=600&fit=crop',
      link: 'Explore',
      model: 'Air Pure'
    },
    {
      id: 4,
      title: 'Smart Air Grand Touring. Relentless range. Supercar speed. Lavish luxury.',
      description: 'Ultimate performance.',
      image: 'https://images.unsplash.com/photo-1553882900-f2b06423ff66?w=1200&h=600&fit=crop',
      link: 'Explore',
      model: 'Air Grand Touring'
    }
  ];

  const blogPosts = [
    {
      id: 1,
      date: 'JANUARY 4, 2026',
      title: 'Compromise Nothing: How SmartShowroom Became the Ideal Platform',
      tag: 'Company',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      date: 'FEBRUARY 2, 2026',
      title: 'Elevating the Experience: What\'s New in SmartShowroom v2.0',
      tag: 'Technology',
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      date: 'DECEMBER 18, 2025',
      title: 'SmartShowroom Wins Innovation Award; Proves the Future is Here',
      tag: 'Company',
      image: 'https://images.unsplash.com/photo-1609348744311-3f559e9b8d9e?w=400&h=250&fit=crop'
    }
  ];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlay(false);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlay(false);
  };

  React.useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  // POMA: Feature cards scroll-triggered stagger
  const { setRef: setFeatureRef } = usePOMAStagger(4, {
    intent: 'SCALE_IN',
    staggerMs: 100,
    scrollTriggered: true,
    distance: 20,
  });

  // POMA: Stats scroll-triggered stagger
  const { setRef: setStatRef } = usePOMAStagger(4, {
    intent: 'SCALE_IN',
    staggerMs: 80,
    scrollTriggered: true,
    distance: 0,
  });

  // POMA: Vehicle cards scroll-triggered stagger
  const { setRef: setVehicleRef } = usePOMAStagger(6, {
    intent: 'REVEAL',
    staggerMs: 80,
    scrollTriggered: true,
    distance: 30,
  });

  const features = [
    { icon: Zap, title: 'Smart Match', desc: 'AI engine analyzes your preferences to find your perfect vehicle.' },
    { icon: Shield, title: 'Predictive Service', desc: 'Automated maintenance alerts before issues arise.' },
    { icon: BarChart3, title: 'Value Tracker', desc: 'Real-time market analytics and asset appreciation monitoring.' },
    { icon: Sparkles, title: 'AI Advisor', desc: 'Personalized recommendations from our advanced neural network.' },
  ];

  const vehicles = [
    { name: 'Apex One', class: 'Ultimate Sedan', price: '₹1,29,48,000', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80&auto=format' },
    { name: 'Lumina GT', class: 'Electric Performance', price: '₹76,77,500', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80&auto=format' },
    { name: 'Vanguard X', class: 'Luxury Command', price: '₹1,11,22,000', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80&auto=format' },
    { name: 'Zenith R', class: 'Hypercar Elite', price: '₹20,33,50,000', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80&auto=format' },
    { name: 'Ghost EV', class: 'Stealth Sedan', price: '₹97,94,000', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80&auto=format' },
    { name: 'Interceptor', class: 'Track Beast', price: '₹2,39,87,000', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80&auto=format' },
  ];

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30 overflow-x-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[128px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-[128px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '1s' }} />

        <div className="container mx-auto px-6 relative z-10 text-center hero-content">
          <div ref={setHeroRef(0)} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md">
            <span className="text-primary text-sm font-bold tracking-widest uppercase">Next Gen Automotive AI</span>
          </div>

          <h1 ref={setHeroRef(1)} className="text-6xl md:text-8xl font-heading font-black tracking-tight mb-8 leading-tight">
            FUTURE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x">DRIVEN</span>
          </h1>

          <p ref={setHeroRef(2)} className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            The world's most advanced AI-integrated automotive portal. <br className="hidden md:block" />
            Where machine intelligence meets driving performance.
          </p>

          <div ref={setHeroRef(3)} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to="/login" className="group relative px-8 py-4 bg-primary hover:bg-primary/90 rounded-full text-white font-bold tracking-wide transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]">
              <span className="relative z-10 flex items-center gap-2">
                Enter Showroom <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <button
              onClick={() => document.getElementById('vehicle-collection')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 text-white font-bold tracking-wide transition-all flex items-center gap-2 backdrop-blur-sm"
            >
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-white border-b-[5px] border-b-transparent ml-1"></div>
              </span>
              Explore Collection
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-6 h-10 rounded-full border-2 border-white flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Video Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <VideoHero />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative bg-surface/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">ECOSYSTEM</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} ref={setFeatureRef(idx)} className="feature-card glass-card group hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:rotate-6 transition-all duration-300">
                    <Icon size={28} className="text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3D Car Showcase Section */}
      <CarShowcase />

      {/* Professional Carousel Section */}
      <motion.section
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        className="showcase-section bg-black py-20"
      >
        <h2 className="section-title showcase-title text-white text-center mb-12 text-4xl font-black">Explore Our Elite Collection</h2>

        <div className="carousel-container max-w-5xl mx-auto px-6">
          <button
            className="carousel-btn carousel-btn-prev"
            onClick={handlePrevSlide}
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="carousel-slide"
            >
              <div className="slide-image">
                <img src={slides[currentSlide].image} alt={slides[currentSlide].title} />
              </div>
              <div className="slide-content bg-white/95 p-6 rounded-lg">
                <h3 className="slide-title text-black text-2xl font-bold mb-3">{slides[currentSlide].title}</h3>
                <p className="slide-description text-gray-700 mb-6">{slides[currentSlide].description}</p>
                <button className="btn btn-primary">
                  {slides[currentSlide].link} →
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            className="carousel-btn carousel-btn-next"
            onClick={handleNextSlide}
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="carousel-indicators mt-8">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              className={`indicator ${currentSlide === index ? 'active' : ''}`}
              onClick={() => {
                setCurrentSlide(index);
                setIsAutoPlay(false);
              }}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="slide-counter text-white text-center mt-6">
          {currentSlide + 1} / {slides.length}
        </div>
      </motion.section>

      {/* Stories Section */}
      <motion.section
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        className="stories-section bg-gray-900/50 py-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="section-title text-white text-4xl font-black text-center mb-4">SmartShowroom Stories</h2>
          <p className="section-subtitle text-gray-400 text-center mb-12">Latest news, insights, and updates from our platform</p>

          <div className="blog-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <motion.article
                key={post.id}
                whileHover={{ y: -5 }}
                className="blog-card bg-surface/50 rounded-lg overflow-hidden border border-white/5 hover:border-primary/50 transition-all"
              >
                <div className="blog-image relative overflow-hidden h-48">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                  <span className="blog-tag absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded text-xs font-bold">
                    {post.tag}
                  </span>
                </div>
                <div className="blog-content p-6">
                  <time className="blog-date text-gray-500 text-xs font-bold">{post.date}</time>
                  <h3 className="blog-title text-white text-lg font-bold mt-3 mb-4 line-clamp-2">{post.title}</h3>
                  <a href="#" className="read-more text-primary font-bold text-sm hover:opacity-70 transition-opacity inline-flex items-center gap-2">
                    Read Article →
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>
      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-black/40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Fleet Value', value: '₹19.92Cr', color: 'text-primary' },
              { label: 'Active Members', value: '50K+', color: 'text-accent' },
              { label: 'Success Rate', value: '99.8%', color: 'text-secondary' },
              { label: 'AI Predictions', value: '4.2M+', color: 'text-blue-400' },
            ].map((stat, idx) => (
              <div key={idx} ref={setStatRef(idx)} className="stat-item text-center">
                <div className={`text-4xl md:text-5xl font-black font-heading mb-2 ${stat.color} tracking-tight`}>
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sales Board Section */}
      <SalesBoard />

      {/* Vehicle Collection */}
      <section id="vehicle-collection" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-black mb-2">
                THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">COLLECTION</span>
              </h2>
              <p className="text-gray-400">Curated for the ultimate driving experience.</p>
            </div>
            <Link to="/inventory" className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-white transition-colors">
              View All Inventory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle, idx) => (
              <Link to="/inventory" key={idx} ref={setVehicleRef(idx)} className="vehicle-card group relative rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer block">
                {/* Vehicle Image */}
                <img src={vehicle.image} alt={vehicle.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-accent text-xs font-bold uppercase tracking-widest mb-2">{vehicle.class}</p>
                    <h3 className="text-3xl font-heading font-black mb-2">{vehicle.name}</h3>
                    <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      <span className="text-2xl font-bold">{vehicle.price}</span>
                      <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/inventory" className="btn-primary w-full inline-block text-center">View All Inventory</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto glass-card border border-white/10 p-12 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />

            <h2 className="text-4xl md:text-5xl font-heading font-black mb-6">
              Ready to Drive <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Tomorrow</span>?
            </h2>
            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
              Join thousands of elite members who have transformed their automotive experience through AI-driven insights.
            </p>
            <Link to="/login" className="inline-block px-10 py-5 bg-white text-black font-bold text-lg rounded-full hover:bg-gray-200 hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)]">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h6 className="font-heading font-bold text-xl mb-6 text-white tracking-tight">SmartShowroom</h6>
              <p className="text-gray-500 text-sm leading-relaxed">Pioneering the future of automotive excellence with artificial intelligence and predictive analytics.</p>
            </div>
            {[
              { title: 'Products', items: [{ label: 'Vehicles', to: '/inventory' }, { label: 'Compare', to: '/comparison' }, { label: 'Smart Advisor', to: '/buying-assistant' }] },
              { title: 'Dashboard', items: [{ label: 'Overview', to: '/dashboard' }, { label: 'Sales', to: '/sales' }, { label: 'Analytics', to: '/dashboard' }] },
              { title: 'Support', items: [{ label: 'Tickets', to: '/tickets' }, { label: 'Service', to: '/service-queue' }, { label: 'Profile', to: '/profile' }] },
            ].map((section, idx) => (
              <div key={idx}>
                <h6 className="font-bold mb-6 text-white">{section.title}</h6>
                <ul className="space-y-4">
                  {section.items.map((item, i) => (
                    <li key={i}>
                      <Link to={item.to} className="text-gray-500 hover:text-primary transition-colors text-sm">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">© 2026 SmartShowroom. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="text-gray-600 hover:text-gray-400 text-sm">Privacy</a>
              <a href="#" className="text-gray-600 hover:text-gray-400 text-sm">Terms</a>
              <a href="#" className="text-gray-600 hover:text-gray-400 text-sm">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
