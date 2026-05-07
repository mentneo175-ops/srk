import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ZoomIn } from './Icons'

const Gallery = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const images = [
    { 
      title: 'Luxury Villa Exterior', 
      category: 'Architecture',
      url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80'
    },
    { 
      title: 'Modern Interior Design', 
      category: 'Interiors',
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'
    },
    { 
      title: 'Landscaped Gardens', 
      category: 'Landscape',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'
    },
    { 
      title: 'Premium Bedroom', 
      category: 'Interiors',
      url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80'
    },
    { 
      title: 'Gated Entrance', 
      category: 'Community',
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80'
    },
    { 
      title: 'Swimming Pool', 
      category: 'Amenities',
      url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80'
    },
  ]

  return (
    <section id="gallery" ref={ref} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-luxury-emerald font-semibold text-lg mb-4 block">
            Visual Experience
          </span>
          <h2 className="text-5xl font-luxury font-bold mb-6">
            Explore Our <span className="gradient-text">Luxury Spaces</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Immerse yourself in the beauty and elegance of our premium villa community
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer overflow-hidden rounded-3xl aspect-[4/3]"
            >
              {/* Image */}
              <img 
                src={image.url} 
                alt={image.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-luxury-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <span className="text-luxury-emerald text-sm font-semibold mb-2 block">
                    {image.category}
                  </span>
                  <h3 className="text-xl font-bold mb-3">{image.title}</h3>
                  <div className="flex items-center gap-2 text-luxury-gold">
                    <ZoomIn size={20} />
                    <span className="text-sm">View Details</span>
                  </div>
                </motion.div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-emerald/20 to-luxury-gold/20 blur-xl" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="luxury-btn px-10 py-4 glass border-2 border-luxury-emerald rounded-full font-semibold text-lg"
          >
            View Complete Gallery
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Gallery
