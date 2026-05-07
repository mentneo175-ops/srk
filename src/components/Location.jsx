import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, School, Hospital, ShoppingBag, Plane } from './Icons'

const Location = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const nearby = [
    { icon: School, name: 'Premium Schools', distance: '2 km', color: 'text-blue-400' },
    { icon: Hospital, name: 'Multi-Specialty Hospitals', distance: '3 km', color: 'text-red-400' },
    { icon: ShoppingBag, name: 'Shopping Malls', distance: '4 km', color: 'text-purple-400' },
    { icon: Plane, name: 'International Airport', distance: '15 km', color: 'text-luxury-emerald' },
  ]

  return (
    <section id="location" ref={ref} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-luxury-emerald font-semibold text-lg mb-4 block">
            Strategic Location
          </span>
          <h2 className="text-5xl font-luxury font-bold mb-6">
            Prime <span className="gradient-text">Connectivity</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Perfectly positioned for modern living with easy access to all essential amenities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass p-6 rounded-3xl aspect-square relative overflow-hidden">
              {/* Real Map Background */}
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80" 
                alt="Location Map"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              
              {/* Animated Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-emerald/10 to-luxury-gold/10">
                {/* Center Point */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="w-12 h-12 bg-luxury-emerald rounded-full flex items-center justify-center glow-emerald">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                </motion.div>

                {/* Animated Rings */}
                {[1, 2, 3].map((ring) => (
                  <motion.div
                    key={ring}
                    animate={{ scale: [1, 2, 3], opacity: [0.5, 0.2, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: ring * 0.5 }}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 border-2 border-luxury-emerald rounded-full"
                  />
                ))}

                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full">
                  {nearby.map((_, index) => {
                    const angle = (index * 360) / nearby.length
                    const x1 = 50
                    const y1 = 50
                    const x2 = 50 + 35 * Math.cos((angle * Math.PI) / 180)
                    const y2 = 50 + 35 * Math.sin((angle * Math.PI) / 180)

                    return (
                      <motion.line
                        key={index}
                        x1={`${x1}%`}
                        y1={`${y1}%`}
                        x2={`${x2}%`}
                        y2={`${y2}%`}
                        stroke="url(#gradient)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={isInView ? { pathLength: 1 } : {}}
                        transition={{ duration: 1, delay: index * 0.2 }}
                      />
                    )
                  })}
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#d4af37" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Location Points */}
                {nearby.map((item, index) => {
                  const angle = (index * 360) / nearby.length
                  const x = 50 + 35 * Math.cos((angle * Math.PI) / 180)
                  const y = 50 + 35 * Math.sin((angle * Math.PI) / 180)

                  return (
                    <motion.div
                      key={index}
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="absolute"
                      style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`w-10 h-10 glass rounded-full flex items-center justify-center ${item.color} cursor-pointer`}
                      >
                        <item.icon size={20} />
                      </motion.div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Nearby Places List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {nearby.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
                className="glass p-6 rounded-2xl flex items-center gap-6 group cursor-pointer"
              >
                <div className={`w-16 h-16 bg-gradient-to-br from-luxury-emerald/20 to-luxury-gold/20 rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                  <item.icon size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1 group-hover:text-luxury-emerald transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-gray-400">Within {item.distance}</p>
                </div>
                <div className="text-luxury-gold font-bold text-lg">
                  {item.distance}
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="glass p-6 rounded-2xl border-2 border-luxury-emerald"
            >
              <h3 className="text-xl font-bold mb-3 gradient-text">Highway Access</h3>
              <p className="text-gray-300">
                Direct connectivity to major highways and expressways for seamless travel across the city
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Location
