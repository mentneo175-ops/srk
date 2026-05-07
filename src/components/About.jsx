import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Home, Users, Award, MapPin } from './Icons'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { icon: Users, value: '100+', label: 'Happy Families' },
    { icon: Home, value: 'Premium', label: 'Gated Community' },
    { icon: Award, value: 'Luxury', label: 'Architecture' },
    { icon: MapPin, value: 'Prime', label: 'Location' },
  ]

  return (
    <section id="about" ref={ref} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-luxury-emerald font-semibold text-lg mb-4 block"
            >
              About SKP Real Estate
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-5xl font-luxury font-bold mb-6"
            >
              A Journey Of <span className="gradient-text">Peace & Luxury</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-gray-300 text-lg mb-6 leading-relaxed"
            >
              Experience the epitome of modern living in our meticulously crafted premium villas. 
              Nestled in a serene gated community, each residence is designed to offer unparalleled 
              comfort, security, and sophistication for discerning families.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="text-gray-300 text-lg mb-8 leading-relaxed"
            >
              Our architectural masterpieces blend contemporary design with timeless elegance, 
              featuring spacious layouts, premium finishes, and world-class amenities that 
              redefine luxury living.
            </motion.p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass p-6 rounded-2xl text-center"
                >
                  <stat.icon className="w-10 h-10 mx-auto mb-3 text-luxury-emerald" />
                  <h3 className="text-3xl font-bold gradient-text mb-2">{stat.value}</h3>
                  <p className="text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 3D Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass p-6 rounded-3xl float">
              <div className="aspect-square bg-gradient-to-br from-luxury-emerald/20 to-luxury-gold/20 rounded-2xl overflow-hidden relative">
                {/* Background Image */}
                <img 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" 
                  alt="Luxury Villa"
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 border-4 border-luxury-emerald/30 rounded-full"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute w-32 h-32 border-4 border-luxury-gold/30 rounded-full"
                  />
                  <div className="absolute text-center bg-luxury-dark/80 backdrop-blur-sm p-6 rounded-2xl">
                    <Home className="w-16 h-16 mx-auto mb-3 text-luxury-emerald" />
                    <p className="text-xl font-luxury font-bold gradient-text">Premium Villas</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 glass p-3 rounded-xl"
            >
              <p className="text-luxury-emerald font-bold text-sm">2 & 3 BHK</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 glass p-3 rounded-xl"
            >
              <p className="text-luxury-gold font-bold text-sm">Gated Community</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
