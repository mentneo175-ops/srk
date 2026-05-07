import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Send, MessageCircle, Calendar } from './Icons'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Add your form submission logic here
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const contactInfo = [
    { icon: Phone, title: 'Call Us', value: '+91 98765 43210', action: 'tel:+919876543210' },
    { icon: Mail, title: 'Email Us', value: 'info@skprealestate.com', action: 'mailto:info@skprealestate.com' },
    { icon: MapPin, title: 'Visit Us', value: 'Premium Location, Your City', action: '#' },
  ]

  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-luxury-emerald font-semibold text-lg mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-5xl font-luxury font-bold mb-6">
            Start Your <span className="gradient-text">Luxury Journey</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Connect with us today to schedule a site visit and experience luxury living firsthand
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="glass p-8 rounded-3xl space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-luxury-dark/50 border border-gray-700 rounded-2xl focus:border-luxury-emerald focus:outline-none transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-luxury-dark/50 border border-gray-700 rounded-2xl focus:border-luxury-emerald focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-luxury-dark/50 border border-gray-700 rounded-2xl focus:border-luxury-emerald focus:outline-none transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-6 py-4 bg-luxury-dark/50 border border-gray-700 rounded-2xl focus:border-luxury-emerald focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(16, 185, 129, 0.6)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full luxury-btn px-8 py-4 bg-gradient-to-r from-luxury-emerald to-luxury-gold rounded-full font-semibold text-lg flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.action}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
                className="glass p-6 rounded-2xl flex items-center gap-6 group cursor-pointer block"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-luxury-emerald to-luxury-gold rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">{info.title}</p>
                  <h3 className="text-lg font-bold group-hover:text-luxury-emerald transition-colors">
                    {info.value}
                  </h3>
                </div>
              </motion.a>
            ))}

            {/* Quick Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="space-y-4 pt-6"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full luxury-btn px-8 py-4 bg-green-600 hover:bg-green-700 rounded-full font-semibold text-lg flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                WhatsApp Us
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full luxury-btn px-8 py-4 glass border-2 border-luxury-gold rounded-full font-semibold text-lg flex items-center justify-center gap-2"
              >
                <Calendar size={20} />
                Book Site Visit
              </motion.button>
            </motion.div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="glass p-6 rounded-2xl border-2 border-luxury-emerald/30"
            >
              <h3 className="text-xl font-bold mb-4 gradient-text">Office Hours</h3>
              <div className="space-y-2 text-gray-300">
                <p className="flex justify-between">
                  <span>Monday - Saturday:</span>
                  <span className="font-semibold">9:00 AM - 7:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-semibold">10:00 AM - 5:00 PM</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
