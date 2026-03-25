import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, X } from 'lucide-react';

const VideoHero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Professional automotive video (Free stock video)
  // Option 1: Working Pexels video (uncomment to use)
  const videoUrl = 'https://videos.pexels.com/video-files/3045163/3045163-sd_640_360_30fps.mp4';
  
  // Option 2: Alternative Pixabay video - uncomment if above doesn't work
  // const videoUrl = 'https://pixabay.com/videos/download/car-driving-fast-luxury-5385/';
  
  // Option 3: Or upload your own MP4 file to /public folder and use:
  // const videoUrl = '/automotive-promo.mp4';
  
  const youtubeVideoId = 'dQw4w9WgXcQ'; // Replace with your YouTube video ID

  const handleBookNow = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <section className="video-hero-section">
      {/* Video Background */}
      <div className="video-hero-container">
        
        {/* Video (plays on top) */}
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          crossOrigin="anonymous"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>

        {/* Overlay Gradient */}
        <div className="video-overlay" />

        {/* Content */}
        <div className="video-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text-content"
          >
            <h2 className="hero-headline">
              Drive Intelligence. Own the Future.
            </h2>
            <p className="hero-subheading">
              AI-powered vehicle recommendations tailored to your lifestyle. Book your exclusive test drive today.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBookNow}
              className="book-now-btn"
            >
              <span className="btn-text">Book Now</span>
              <span className="btn-arrow">→</span>
            </motion.button>
          </motion.div>

          {/* Play Button (Optional - if you want a modal video player) */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsPlaying(true)}
            className="play-button"
            aria-label="Play video"
          >
            <Play size={48} fill="white" />
          </motion.button>
        </div>

        {/* Video Preview Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="video-stats"
        >
          <div className="stat-item">
            <span className="stat-icon">⚡</span>
            <span className="stat-text">0-60 in 2.8s</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-icon">🔋</span>
            <span className="stat-text">520 Mi Range</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-icon">🤖</span>
            <span className="stat-text">AI Optimized</span>
          </div>
        </motion.div>
      </div>

      {/* Booking Modal */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={closeModal}
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <h3 className="modal-title">Book Your Test Drive</h3>
            <p className="modal-subtitle">Experience AI-powered luxury on the road. Reserve your slot in minutes.</p>

            <form className="booking-form" onSubmit={(e) => {
              e.preventDefault();
              alert('Booking request submitted! We will contact you soon.');
              closeModal();
            }}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="date">Preferred Date</label>
                <input
                  type="date"
                  id="date"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="vehicle">Vehicle of Interest</label>
                <select id="vehicle" required>
                  <option value="">Select your preferred model</option>
                  <option value="gravity">Smart Gravity SUV</option>
                  <option value="air-pure">Smart Air Pure Sedan</option>
                  <option value="air-touring">Smart Air Grand Touring</option>
                  <option value="lumina">Lumina GT Performance</option>
                  <option value="apex">Apex One Ultimate</option>
                </select>
              </div>

              <button type="submit" className="submit-btn">
                Complete Booking
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* Video Player Modal (Optional) */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="video-modal-overlay"
          onClick={() => setIsPlaying(false)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setIsPlaying(false)}
              aria-label="Close video"
            >
              <X size={28} />
            </button>

            <iframe
              width="100%"
              height="600"
              src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1`}
              title="SmartShowroom Video Tour"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default VideoHero;
