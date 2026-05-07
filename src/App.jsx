import React from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
// import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Amenities from './components/Amenities'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'
import MouseGlow from './components/MouseGlow'

function App() {
  return (
    <div className="relative min-h-screen bg-luxury-dark text-white">
      <ParticleBackground />
      <MouseGlow />
      <Navbar />
      
      {/* Temporary Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80" 
            alt="Luxury Villa"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-dark/80 via-luxury-dark/50 to-luxury-dark z-10" />
        <div className="relative z-20 text-center px-6">
          <div className="glass p-12 rounded-3xl max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block px-6 py-2 bg-luxury-emerald/20 border border-luxury-emerald rounded-full mb-6"
            >
              <span className="text-luxury-emerald font-semibold">2 & 3 BHK Premium Villas</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-5xl md:text-7xl font-luxury font-bold mb-6 leading-tight"
            >
              Step Into A Journey <br />
              <span className="gradient-text">Of Peace</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 font-light"
            >
              Luxury Villas Crafted For Modern Families
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="luxury-btn px-8 py-4 bg-gradient-to-r from-luxury-emerald to-luxury-gold rounded-full font-semibold text-lg"
              >
                Explore Project
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="luxury-btn px-8 py-4 glass border-2 border-luxury-gold rounded-full font-semibold text-lg"
              >
                Download Brochure
              </motion.button>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-luxury-emerald rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-luxury-emerald rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      <About />
      <Features />
      <Gallery />
      <Location />
      <Amenities />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
