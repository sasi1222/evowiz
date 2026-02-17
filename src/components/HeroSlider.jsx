import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
}

export default function HeroSlider() {
  const titleText = 'Break free from boring'
  const [displayText, setDisplayText] = useState('')
  const typingSpeed = 80

  useEffect(() => {
    setDisplayText('')
    let idx = 0
    const timer = setInterval(() => {
      if (idx < titleText.length) {
        setDisplayText(titleText.slice(0, idx + 1))
        idx += 1
      } else {
        clearInterval(timer)
      }
    }, typingSpeed)

    return () => clearInterval(timer)
  }, [titleText])

  return (
    <section className="mtop-20 relative w-full overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={new URL('../assets/images/video.webm', import.meta.url).href} type="video/webm" />
        <source src={new URL('../assets/images/video.mp4', import.meta.url).href} type="video/mp4" />
      </video>

      {/* Dark Navy Overlay */}
      <div className="absolute inset-0 hero-overlay-fallback"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="container-wide px-6 py-4 max-w-4xl text-center flex flex-col items-center justify-center min-h-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Main Title (typing animation) - cursor removed */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-black mb-2 leading-tight uppercase hero-split-text"
              style={{
                backgroundImage: 'linear-gradient(to right, #FFFFFF 0%, #FFFFFF 50%, #F4B400 50%, #F4B400 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              <span className="inline-block tracking-tight" aria-hidden>{displayText}</span>
            </motion.h1>

            {/* Subtitle in curved banner with split color */}
            <motion.div
              variants={itemVariants}
              className="mb-10 w-full"
            >
              <p className="text-lg md:text-xl text-white max-w-3xl mx-auto leading-relaxed px-8 py-4 rounded-2xl hero-split-banner"
                 style={{
                   backgroundImage: 'linear-gradient(to right, rgba(66, 135, 245, 0.85) 0%, rgba(66, 135, 245, 0.85) 50%, rgba(244, 180, 0, 0.85) 50%, rgba(244, 180, 0, 0.85) 100%)',
                 }}>
                We create marketing that stands out and delivers results.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-2"
            >
              <Link
                to="/services"
                className="hero-btn hero-btn-outline"
              >
                View Services
              </Link>
              <Link
                to="/contact"
                className="hero-btn hero-btn-neon"
              >
                Let's build something great
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-white/50 text-center">
          <p className="text-xs mb-1">Scroll</p>
          <svg className="w-5 h-5 mx-auto animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
