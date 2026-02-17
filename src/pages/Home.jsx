import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider'
import ScrollRevealSection from '../components/ScrollRevealSection'
import ScrollOverlapSection from '../components/ScrollOverlapSection'
import ROIHeroSection from '../components/ROIHeroSection'
import VideoSlider from '../components/VideoSlider'
import CoreServicesSection from '../components/CoreServicesSection'
import LetsGrowSection from '../components/LetsGrowSection'
import WhatDefinesUsSection from '../components/WhatDefinesUsSection'
import BlogsSection from '../components/BlogsSection'
import BlogsSectionDark from '../components/BlogsSectionDark'
 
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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

function Counter({ end, duration = 2 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = end / (duration * 60)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [end, duration])

  return count
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Slider Section */}
      <HeroSlider />

   
      {/* Scroll Reveal Section */}
      {/* <ScrollRevealSection /> */}

      {/* Scroll Overlap Section */}
      <ScrollOverlapSection />
   {/* ROI Hero Section */}
      <ROIHeroSection />
      <CoreServicesSection />
  <LetsGrowSection />
   <WhatDefinesUsSection />
    <BlogsSectionDark />
   <BlogsSection />

   

   
      {/* CTA Section */}
      <section className="section-padding bg-[#0b1f3a]">
        <div className="container-wide text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's create a data-driven strategy that drives real growth for your organization.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-white text-brand font-bold rounded-lg hover:bg-gray-100 transition-all duration-300"
            >
              Start Your Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
