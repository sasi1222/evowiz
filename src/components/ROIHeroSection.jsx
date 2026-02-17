import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import patternBg from '../assets/images/pattern-scale-at-speed.svg'
import bannerImg from '../assets/images/sspg-newbanner.jpg'

export default function ROIHeroSection() {
  const [offsetY, setOffsetY] = useState(0)
  const containerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const scrolled = window.scrollY - (rect.top - window.innerHeight)
        setOffsetY(scrolled * 0.5) // Parallax effect
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center"
      style={{
        backgroundColor: '#f5f1eb',
        backgroundImage: `url(${patternBg})`,
        // backgroundSize: '600px 600px',
        backgroundPosition: 'right center',
        backgroundRepeat: 'repeat',
        backgroundBlendMode: 'multiply',
      }}
    >
      {/* Curve Divider - Diagonal Design */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 z-0">
        <svg 
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 300 1000"
        >
          <defs>
            <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: 'rgba(245, 241, 235, 0.8)', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: 'rgba(245, 241, 235, 0)', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path d="M 150 0 Q 250 500 150 1000 L 300 1000 L 300 0 Z" fill="url(#curveGradient)" />
        </svg>
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(200, 200, 200, 0.08) 1px, transparent 1px),
                           linear-gradient(rgba(200, 200, 200, 0.08) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-0 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 items-center h-full">
          {/* Left Content - 50% */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.3 }}
            className="md:col-span-5 md:pl-8"
          >
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-2">
              <span className="text-brand block">ROI Driven Digital </span>
              <span className="text-black block text-lg md:text-2xl">Marketing Agency</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed max-w-2xl">
             Evowiz Digital Solutions, the best digital marketing agency in Hyderabad is here to help you make the most of your brand. We offer a wide range of digital marketing services for social media marketing, search engine optimization, performance marketing, and access to diverse media platforms.
            </p>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              {/* Filled Button */}
              <Link
                to="/services"
                className="inline-block px-8 py-4 bg-brand text-white font-bold text-center rounded-sm hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl uppercase text-sm tracking-wider"
              >
                Know More
              </Link>

              {/* Outlined Button */}
              <Link
                to="/about"
                className="inline-block px-8 py-4 border-2 border-brand text-brand font-bold text-center rounded-sm hover:bg-brand hover:text-white transition-all duration-300 uppercase text-sm tracking-wider"
              >
                Our Brand Story
              </Link>
            </div>

            {/* Stats Below Buttons - Hidden */}
            {/* <div className="mt-12 flex gap-12">
              <div>
                <div className="text-3xl font-bold text-brand">150+</div>
                <p className="text-gray-600 text-sm">Active Clients</p>
              </div>
            </div> */}
          </motion.div>

          {/* Right Image - 50% - Full Height */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.3 }}
            className="md:col-span-7 flex justify-end items-stretch h-full md:h-auto"
            style={{
              transform: `translateY(${offsetY * 0.3}px)`,
            }}
          >
            {/* Banner Image - Full Right */}
            <div
              className="relative overflow-hidden"
              style={{
                width: '100%',
                maxWidth: '500px',
                height: '100%',
                marginLeft: 'auto',
              }}
            >
              <img 
                src={bannerImg} 
                alt="Banner"
                style={{
                  position: 'relative',
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  margin: 'auto',
                  clipPath: 'polygon(0 36.397%, 100% 0, 100% 100%, 0% 100%)',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                }}
              />
              
              {/* Gradient Overlay */}
         
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-center"
      >
        <p className="text-gray-600 text-sm mb-2 uppercase tracking-wider">Scroll Down</p>
        <div className="text-brand text-2xl">↓</div>
      </motion.div> */}
    </section>
  )
}
