import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Star } from 'lucide-react';
import '../styles/HomePage.css';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const slides = [
    {
      id: 1,
      title: 'Gravity. A new standard for the uncompromising SUV.',
      description: 'Experience luxury SUV redefined.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
      link: 'Explore',
      model: 'Gravity'
    },
    {
      id: 2,
      title: 'Gravity. Engineered for life, and for safety.',
      description: 'Advanced safety technology.',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&h=600&fit=crop',
      link: 'Explore',
      model: 'Gravity'
    },
    {
      id: 3,
      title: 'Air Pure. Range, performance, efficiency, and space.',
      description: 'The perfect balance.',
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c3cababb4?w=1200&h=600&fit=crop',
      link: 'Explore',
      model: 'Air Pure'
    },
    {
      id: 4,
      title: 'Air Grand Touring. Relentless range. Supercar speed. Lavish luxury.',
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
      title: 'Compromise Nothing: How Smart Showroom Became the Ideal Platform',
      tag: 'Company',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      date: 'FEBRUARY 2, 2026',
      title: 'Elevating the Experience: What\'s New in Smart Showroom v2.0',
      tag: 'Technology',
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      date: 'DECEMBER 18, 2025',
      title: 'Smart Showroom Wins Innovation Award; Proves the Future is Here',
      tag: 'Company',
      image: 'https://images.unsplash.com/photo-1609348744311-3f559e9b8d9e?w=400&h=250&fit=crop'
    }
  ];

  const vehicles = [
    {
      name: 'Smart Gravity',
      leasePrice: '₹45,900',
      buyPrice: '₹58,90,000',
      features: ['450 mi Range', 'Luxury SUV', 'Advanced Safety']
    },
    {
      name: 'Smart Air Pure',
      leasePrice: '₹37,400',
      buyPrice: '₹46,42,500',
      features: ['400 mi Range', 'Sedan', 'Efficiency']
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

  return (
    <div className="home-page">
      {/* Top Promotional Banner */}
      <motion.div
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        className="promo-banner"
      >
        <div className="promo-content">
          <span className="promo-text">
            🎉 Ready to Level Up? Upgrade your drive with premium features.{' '}
            <a href="#showcase" className="promo-link">
              View Available Options →
            </a>
          </span>
        </div>
      </motion.div>

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Smart Showroom</div>
          <div className="nav-menu">
            <a href="#gravity" className="nav-item">Gravity</a>
            <a href="#air" className="nav-item">Air</a>
            <a href="#pre-owned" className="nav-item">Pre-Owned</a>
            <a href="#discover" className="nav-item">Discover</a>
          </div>
          <div className="nav-actions">
            <button className="demo-btn">DEMO DRIVE</button>
            <span className="region-icon">🌐</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="hero-section"
      >
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1560958089-b8a46dd81a86?w=1400&h=700&fit=crop"
            alt="Hero Background"
            className="hero-image"
          />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hero-headline"
          >
            Award-winning. Always thrilling.
          </motion.h1>
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hero-subheading"
          >
            Experience the pinnacle of automotive excellence with cutting-edge AI technology and luxurious design.
          </motion.p>
        </div>

        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-value">450 mi</span>
            <span className="stat-label">EST. RANGE</span>
          </div>
          <div className="stat">
            <span className="stat-value">1.99%</span>
            <span className="stat-label">APR FOR 72 MOS</span>
          </div>
          <div className="stat-buttons">
            <button className="btn btn-primary">DESIGN YOURS</button>
            <button className="btn btn-secondary">VIEW INVENTORY</button>
          </div>
        </div>
      </motion.section>

      {/* Vehicle Model Spotlight - Gravity */}
      <motion.section
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="vehicle-spotlight"
        id="gravity"
      >
        <div className="spotlight-image">
          <img
            src="https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=1000&h=600&fit=crop"
            alt="Smart Gravity SUV"
          />
          <div className="spotlight-badge">NEW</div>
        </div>
        <div className="spotlight-content">
          <h2 className="spotlight-title">Smart Gravity Pure</h2>
          <p className="spotlight-subtitle">Named to Innovation Awards for the Third Straight Year</p>
          <p className="spotlight-description">
            Perfect balance of having it all. Discover the award-winning Smart Gravity with advanced safety features,
            luxurious interior, and incredible range.
          </p>
          <div className="pricing-pills">
            <div className="price-pill">
              <span className="price-label">LEASE FROM</span>
              <span className="price-value">₹45,900/mo</span>
              <span className="price-note">for qualified customers</span>
            </div>
            <div className="price-pill">
              <span className="price-label">BUY FROM</span>
              <span className="price-value">₹58,90,000</span>
              <span className="price-note">including incentives</span>
            </div>
          </div>
          <button className="btn btn-primary btn-lg">EXPLORE GRAVITY →</button>
        </div>
      </motion.section>

      {/* Brand Mission */}
      <motion.section
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        className="mission-section"
      >
        <div className="mission-header">
          <h2 className="section-title">A New Standard of Automotive Excellence</h2>
          <p className="section-subtitle">
            Designed with Purpose. Engineered with Innovation. Built for Tomorrow.
          </p>
        </div>

        <div className="mission-content">
          <div className="mission-text">
            <h3>Technology that drives innovation.</h3>
            <p>
              Our in-house developed AI technology, innovative design, and advanced motors allow customers to
              experience the future of mobility. Smart integration with mobile apps, advanced safety systems, and
              personalized driving experiences.
            </p>
            <a href="#" className="learn-more-link">
              LEARN MORE ABOUT SMART SHOWROOM →
            </a>
          </div>
          <div className="mission-image">
            <img
              src="https://images.unsplash.com/photo-1565043666747-69f6646db940?w=500&h=400&fit=crop"
              alt="Innovation"
            />
          </div>
        </div>

        {/* Sticky Navigation */}
        <div className="sticky-nav">
          <a href="#about" className="sticky-nav-item">About Us</a>
          <a href="#innovation" className="sticky-nav-item">Innovation</a>
          <a href="#charging" className="sticky-nav-item">Smart Features</a>
          <a href="#service" className="sticky-nav-item">Support</a>
          <a href="#safety" className="sticky-nav-item">Safety</a>
        </div>
      </motion.section>

      {/* Offers & Locations */}
      <motion.section
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        className="offers-section"
      >
        <div className="offers-grid">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="offers-card"
          >
            <div className="card-image">
              <img
                src="https://images.unsplash.com/photo-1464207687429-7505649dae38?w=500&h=400&fit=crop"
                alt="Current Offers"
              />
            </div>
            <div className="card-overlay">
              <h3>Current Offers</h3>
              <p>Exclusive deals on selected models</p>
              <button className="btn btn-secondary">VIEW OFFERS →</button>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="offers-card"
          >
            <div className="card-image">
              <img
                src="https://images.unsplash.com/photo-1549827260-f3db3d440ca6?w=500&h=400&fit=crop"
                alt="Showroom Locations"
              />
            </div>
            <div className="card-overlay">
              <h3>Showroom Locations</h3>
              <p>Visit our premium showrooms</p>
              <button className="btn btn-secondary">FIND A LOCATION →</button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Vehicle Showcase Carousel */}
      <motion.section
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        className="showcase-section"
        id="showcase"
      >
        <h2 className="section-title showcase-title">Explore Our Collection</h2>

        <div className="carousel-container">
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
              <div className="slide-content">
                <h3 className="slide-title">{slides[currentSlide].title}</h3>
                <p className="slide-description">{slides[currentSlide].description}</p>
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
        <div className="carousel-indicators">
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
        <div className="slide-counter">
          {currentSlide + 1} / {slides.length}
        </div>
      </motion.section>

      {/* Blog/Stories Section */}
      <motion.section
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        className="stories-section"
      >
        <h2 className="section-title">Smart Showroom Stories</h2>
        <p className="section-subtitle">Latest news, insights, and updates from our platform</p>

        <div className="blog-grid">
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              whileHover={{ y: -5 }}
              className="blog-card"
            >
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
                <span className="blog-tag">{post.tag}</span>
              </div>
              <div className="blog-content">
                <time className="blog-date">{post.date}</time>
                <h3 className="blog-title">{post.title}</h3>
                <a href="#" className="read-more">
                  Read Article →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* Newsletter Section */}
      <motion.section
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        className="newsletter-section"
      >
        <div className="newsletter-content">
          <h2>Stay up to speed on the latest at Smart Showroom</h2>
          <p>Get exclusive updates, new features, and special offers delivered to your inbox.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="newsletter-input"
              required
            />
            <button type="submit" className="btn btn-primary">
              Subscribe →
            </button>
          </form>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <h4>Smart Vehicles</h4>
            <ul>
              <li><a href="#gravity">Explore Gravity</a></li>
              <li><a href="#air">Explore Air</a></li>
              <li><a href="#">Compare Vehicles</a></li>
              <li><a href="#">Customize</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Smart Showroom</h4>
            <ul>
              <li><a href="#">Company</a></li>
              <li><a href="#">Leadership</a></li>
              <li><a href="#">Stories</a></li>
              <li><a href="#">Tech Talks</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>More</h4>
            <ul>
              <li><a href="#">Ownership</a></li>
              <li><a href="#">Support</a></li>
              <li><a href="#">Accessories</a></li>
              <li><a href="#">Financial Services</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Connect</h4>
            <ul>
              <li><a href="#" target="_blank" rel="noopener noreferrer">Twitter</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer">YouTube</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Smart Showroom. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
