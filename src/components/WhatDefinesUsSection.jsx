import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import patternBg from '../assets/images/big-thinker-pattern.png'
import valuesIllustration from '../assets/images/values_illustration.svg'

export default function WhatDefinesUsSection() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section 
      className="relative w-full py-20 bg-white overflow-hidden"
      style={{
        backgroundImage: `url(${patternBg})`,
        backgroundPosition: 'top right',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'auto 400px',
      }}
    >
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Column - Arrow Icon and Heading */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="md:col-span-5 flex flex-col items-center md:items-start"
          >
            {/* Large Illustration Icon */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 100 }}
              viewport={{ once: true }}
              className="mb-12 relative w-64 h-64"
            >
              <img 
                src={valuesIllustration}
                alt="Values Illustration"
                className="w-full h-full object-contain drop-shadow-lg"
              />
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-black text-center md:text-left"
            >
              What defines us
            </motion.h2>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="md:col-span-7"
          >
            {/* Main Heading */}
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-3xl md:text-4xl font-bold text-black leading-tight mb-6"
            >
              We're brand builders at heart, creators by design, tech enthusiasts in practice, and integrated at our core.
            </motion.h3>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-gray-600 text-base md:text-lg leading-relaxed mb-8"
            >
              We're on a mission to take the very best of Indian creative talent to the world. 
              Driven by a ferocious hunger to create tangible impact for your business, we work 
              with in-house specialists, industry partners and technology leaders to push the 
              boundaries of creativity and put your brand on the global stage.
            </motion.p>

            {/* CTA Button with Animated Arrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <Link
                to="/about"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white font-semibold text-base rounded-full hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-2xl group"
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  Dive Into Our Culture
                </motion.span>
                <motion.div
                  className="relative w-5 h-5 flex items-center justify-center"
                  animate={{
                    x: isHovered ? 6 : 0,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: 'easeInOut',
                    type: 'spring',
                    stiffness: 300,
                  }}
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    className="w-full h-full"
                  >
                    {/* First line - upper checkmark part */}
                    <line x1="4" y1="12" x2="10" y2="18" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    {/* Second line - lower checkmark part */}
                    <line x1="10" y1="18" x2="20" y2="8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gray-100/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-100/20 rounded-full blur-3xl -z-10"></div>
    </section>
  )
}
