import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, MapPin, Trees, Building2, Users, Layout, Road, Sparkles } from './Icons'

const Features = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Shield,
      title: 'Gated Community',
      description: 'Premium security with 24/7 surveillance and controlled access for complete peace of mind.'
    },
    {
      icon: Shield,
      title: '24/7 Security',
      description: 'Round-the-clock professional security personnel ensuring your family\'s safety.'
    },
    {
      icon: MapPin,
      title: 'Prime Connectivity',
      description: 'Strategic location with easy access to highways, metro, and major city landmarks.'
    },
    {
      icon: Trees,
      title: 'Green Landscapes',
      description: 'Lush gardens and landscaped surroundings creating a serene living environment.'
    },
    {
      icon: Building2,
      title: 'Premium Construction',
      description: 'World-class construction quality with premium materials and modern techniques.'
    },
    {
      icon: Users,
      title: 'Family-Friendly',
      description: 'Thoughtfully designed layouts perfect for modern families and children.'
    },
    {
      icon: Road,
      title: 'Wide Roads',
      description: 'Spacious internal roads with ample parking and smooth traffic flow.'
    },
    {
      icon: Sparkles,
      title: 'Smart Urban Living',
      description: 'Modern amenities and smart home features for contemporary lifestyle.'
    },
  ]

  return (
    <section id="features" ref={ref} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-luxury-emerald font-semibold text-lg mb-4 block">
            Premium Features
          </span>
          <h2 className="text-5xl font-luxury font-bold mb-6">
            Unmatched <span className="gradient-text">Luxury & Comfort</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Every detail meticulously crafted to provide you with an extraordinary living experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass p-8 rounded-3xl group cursor-pointer relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-emerald/0 to-luxury-gold/0 group-hover:from-luxury-emerald/10 group-hover:to-luxury-gold/10 transition-all duration-500" />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-luxury-emerald to-luxury-gold rounded-2xl flex items-center justify-center mb-6 glow-emerald"
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-luxury-emerald transition-colors">
                  {feature.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-luxury-emerald/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
