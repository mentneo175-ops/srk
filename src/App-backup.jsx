import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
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
      <Hero />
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
