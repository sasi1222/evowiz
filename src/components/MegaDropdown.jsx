import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const services = [
  {
    category: 'Digital Marketing',
    subcategories: [
      'SEO Optimization',
      'Google & Meta Ads',
      'Social Media Marketing',
      'Content Marketing',
    ]
  },
  {
    category: 'Technology',
    subcategories: [
      'Website Development',
      'E-commerce Solutions',
      'Conversion Rate Optimization',
      'Analytics & Tracking',
    ]
  },
]

const serviceDetails = {
  'SEO Optimization': {
    title: 'SEO Optimization',
    description: 'Boost your visibility with advanced SEO strategies',
    link: '/services/digital-marketing'
  },
  'Google & Meta Ads': {
    title: 'Google & Meta Ads',
    description: 'Targeted campaigns for maximum ROI',
    link: '/services/digital-marketing'
  },
  'Social Media Marketing': {
    title: 'Social Media Marketing',
    description: 'Engage and grow your social presence',
    link: '/services/digital-marketing'
  },
  'Content Marketing': {
    title: 'Content Marketing',
    description: 'Compelling content that converts',
    link: '/services/digital-marketing'
  },
  'Website Development': {
    title: 'Website Development',
    description: 'Custom, fast, and modern websites',
    link: '/services'
  },
  'E-commerce Solutions': {
    title: 'E-commerce Solutions',
    description: 'Complete online store setup',
    link: '/services'
  },
  'Conversion Rate Optimization': {
    title: 'Conversion Rate Optimization',
    description: 'Maximize your conversions',
    link: '/services'
  },
  'Analytics & Tracking': {
    title: 'Analytics & Tracking',
    description: 'Data-driven insights',
    link: '/services'
  },
}

const containerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      staggerChildren: 0.05,
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.2 }
  }
}

export default function MegaDropdown() {
  const [selectedService, setSelectedService] = useState('SEO Optimization')

  return (
    <motion.div
      className="fixed left-0 right-0 top-20 bg-secondary/95 backdrop-blur-md border-b border-white/10 shadow-2xl w-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{ zIndex: 1000 }}
    >
      <div className="flex flex-col md:flex-row w-full container-wide mx-auto">
        {/* Left Sidebar */}
        <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-white/10 p-6">
          <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
          <div className="space-y-4">
            {services.map((section, idx) => (
              <div key={idx}>
                <h4 className="text-white font-semibold text-sm mb-2 pb-1.5 border-b border-brand/30">
                  {section.category}
                </h4>
                <div className="space-y-1">
                  {section.subcategories.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedService(item)}
                      className={`block w-full text-left px-3 py-1.5 rounded-lg transition-all duration-300 ${
                        selectedService === item
                          ? 'bg-brand text-white'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 p-6 md:p-8">
          <div className="mb-8">
            <h2 className="text-white text-2xl font-bold flex items-center gap-2">
              {serviceDetails[selectedService]?.title}
              <span className="text-brand">→</span>
            </h2>
          </div>
          <p className="text-gray-300 mb-8 text-base leading-relaxed max-w-md">
            {serviceDetails[selectedService]?.description}
          </p>
          <Link
            to={serviceDetails[selectedService]?.link || '/services'}
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-700 hover:bg-teal-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Learn More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black/20 border-t border-white/10 px-8 md:px-12 py-5 md:py-6 container-wide mx-auto w-full">
        <p className="text-sm text-gray-400">
          Explore all our digital solutions designed to drive your business growth
        </p>
      </div>
    </motion.div>
  )
}
