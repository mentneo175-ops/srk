import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Home, Waves, Dumbbell, Baby, TreePine, ParkingCircle, Users, Shield } from './Icons'

const Amenities = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const amenities = [
    { icon: Home, title: 'Clubhouse', description: 'Premium clubhouse with modern facilities' },
    { icon: Waves, title: 'Swimming Pool', description: 'Olympic-size swimming pool with kids section' },
    { icon: Dumbbell, title: 'Fitness Center', description: 'State-of-the-art gym with latest equipment' },
    { icon: Baby, title: 'Kids Play Area', description: 'Safe and fun play zones for children' },
    { icon: TreePine, title: 'Jogging Track', description: 'Dedicated jogging and cycling tracks' },
    { icon: ParkingCircle, title: 'Landscaped Parks', description: 'Beautiful green spaces and gardens' },
    { icon: Users, title: 'Community Hall', description: 'Spacious hall for events and gatherings' },
    { icon: Shield, title: 'Security Systems', description: 'Advanced CCTV and access control' },
  ]

  return (
    <section id="amenities" ref={ref} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-luxury-emerald font-semibold text-lg mb-4 block">
            World-Class Amenities
          </span>
          <h2 className="text-5xl font-luxury font-bold mb-6">
            Lifestyle <span className="gradient-text">Redefined</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Experience resort-style living with premium amenities designed for your comfort and convenience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: -90 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -15, rotateY: 5 }}
              className="glass p-8 rounded-3xl text-center group cursor-pointer relative overflow-hidden"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-emerald/0 to-luxury-gold/0 group-hover:from-luxury-emerald/20 group-hover:to-luxury-gold/20 transition-all duration-500 rounded-3xl" />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-luxury-emerald to-luxury-gold rounded-2xl flex items-center justify-center glow-emerald"
                >
                  <amenity.icon className="w-10 h-10 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-luxury-emerald transition-colors">
                  {amenity.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {amenity.description}
                </p>
              </div>

              {/* Decorative Corner */}
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                className="absolute top-0 right-0 w-16 h-16 bg-luxury-gold/20 rounded-bl-full"
              />
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="glass p-8 rounded-3xl text-center">
            <h3 className="text-4xl font-bold gradient-text mb-2">50,000+</h3>
            <p className="text-gray-400">Sq.Ft. Clubhouse</p>
          </div>
          <div className="glass p-8 rounded-3xl text-center">
            <h3 className="text-4xl font-bold gradient-text mb-2">24/7</h3>
            <p className="text-gray-400">Power & Water Supply</p>
          </div>
          <div className="glass p-8 rounded-3xl text-center">
            <h3 className="text-4xl font-bold gradient-text mb-2">100%</h3>
            <p className="text-gray-400">Vastu Compliant</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Amenities
