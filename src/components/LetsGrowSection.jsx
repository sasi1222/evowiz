import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import blueBgPattern from '../components/WhatDefinesUsSection'

export default function LetsGrowSection() {
  const [displayedText, setDisplayedText] = useState('')
  const [isInView, setIsInView] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const headingRef = useRef(null)
  const fullText = "LET'S GROW\nTOGETHER"

  // Detect when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setIsInView(true)
            setHasAnimated(true)
          }
        })
      },
      { threshold: 0.3 }
    )

    if (headingRef.current) {
      observer.observe(headingRef.current)
    }

    return () => {
      if (headingRef.current) {
        observer.unobserve(headingRef.current)
      }
    }
  }, [hasAnimated])

  // Typing animation - only runs when in view
  useEffect(() => {
    if (!isInView) return

    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index))
        index += 1
      } else {
        clearInterval(timer)
      }
    }, 90)

    return () => clearInterval(timer)
  }, [isInView, fullText])

  const features = [
    {
      icon: '🏆',
      title: 'Award Winning',
    },
    {
      icon: '📊',
      title: 'Proven Results',
    },
    {
      icon: '🎯',
      title: 'Tailored Strategies',
    },
    {
      icon: '💼',
      title: 'Comprehensive',
    },
  ]

  return (
    <section 
      className="relative w-full py-20 overflow-hidden"
      style={{
        //background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
        background: 'linear-gradient(135deg, rgb(169 169 169) 0%, rgb(165 164 166) 100%)',  
    }}
    >
      {/* Background Pattern Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${blueBgPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.3,
          mixBlendMode: 'soft-light',
        }}
      />

      {/* Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        {/* 5 Stars Rating */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-2 mb-4"
        >
          <div className="flex gap-1 text-yellow-300 text-2xl">
            ⭐⭐⭐⭐⭐
          </div>
        </motion.div>

        {/* Rated Text */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="inline-block">
            <div className="flex items-center gap-4">
              <div className="h-px bg-white/50 w-20"></div>
              <p className="text-white font-bold text-sm uppercase tracking-wider">
                Rated 5 Stars on Google
              </p>
              <div className="h-px bg-white/50 w-20"></div>
            </div>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#2d1b4e] leading-none mb-4 whitespace-pre-line">
            {displayedText}
            <span className="inline-block w-[0.12em] h-[0.9em] bg-[#2d1b4e] align-middle ml-2 animate-pulse" />
          </h2>
        </motion.div>

        {/* Blue Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          animate={{ x: [0, -2, 2, -2, 2, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.3 },
            y: { duration: 0.6, delay: 0.3 },
            x: { repeat: Infinity, duration: 0.5, repeatDelay: 2.5, ease: 'easeInOut' },
          }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-10"
        >
          <div className="bg-blue-600 rounded-2xl px-8 py-6 shadow-xl">
            <p className="text-white text-center text-base md:text-lg leading-relaxed">
         Evowiz helps businesses scale with performance-focused digital marketing. We combine strategy, creativity, and data to drive real growth and measurable returns.  </p>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-center items-center gap-4 mb-16"
        >
          {/* Green Button */}
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-[#00ff00] text-black font-black text-base uppercase tracking-wide rounded-xl hover:bg-[#00dd00] transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            Start a Project
          </Link>

          {/* White Button */}
          <Link
            to="/case-studies"
            className="inline-block px-10 py-4 bg-white text-black font-black text-base uppercase tracking-wide rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            See Our Past Work
          </Link>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              viewport={{ once: true }}
             // style={{ background: 'linear-gradient(135deg, rgb(18 41 81 / 85%) 0%, #2563eb 100%)' }}
              className="flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all duration-300"
            >
              <div className="text-5xl mb-3">{feature.icon}</div>
              <p className="text-white font-bold text-center text-sm">
                {feature.title}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
    </section>
  )
}
